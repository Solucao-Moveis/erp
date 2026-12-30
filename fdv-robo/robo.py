"""Robô das 5h: Focco (FoccoIntegrador) -> fdv_raw no Supabase SMERP, para a Ada.

Uso:
  python robo.py --testar      lê o Focco e converte, sem gravar nada
  python robo.py --agora       roda uma vez e grava
  python robo.py               fica ligado e roda todo dia às 05:00 (Brasília)
  python robo.py --agora --forcar   grava mesmo se uma tabela encolher mais de 10%

Variáveis (Environment do EasyPanel; nunca no código):
  SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY   gravação (RPC fdv_carregar)
  ANON_KEY, FDV_JWT                         leitura das views fdv (contagem e contas)
  FOCCO_TOKEN, FOCCO_CHAVE                  FoccoIntegrador
  FDV_TIPOS_BAIXA_CP, FDV_TIPOS_BAIXA_CR    códigos de movimento que contam como baixa (ex.: "1,5")
  FDV_HORA                                  opcional, padrão 05:00
"""
import json
import os
import re
import sys
import time
import urllib.error
import urllib.request
from datetime import date, datetime, timedelta, timezone
from decimal import Decimal

BRASILIA = timezone(timedelta(hours=-3))  # o Brasil não tem horário de verão desde 2019
FOCCO = "https://solucaomoveis.foccoerp.com.br/FoccoIntegrador/api/v1/Exportacao/"
SISTEMA = "focco"
MASCARA = "***.***.***-**"
RE_CPF = re.compile(r"(?<!\d)(?:000)?\d{3}\.?\d{3}\.?\d{3}-?\d{2}(?!\d)", re.ASCII)
CFOP_DEVOL_CLIENTE = {"1201", "1202", "1410", "2201", "2202", "2410"}

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8")


class ErroCarga(Exception):
    pass


def log(msg):
    print(f"{datetime.now(BRASILIA):%d/%m %H:%M:%S} {msg}", flush=True)


def env(nome, obrigatorio=True):
    v = os.environ.get(nome, "").strip()
    if obrigatorio and not v:
        raise ErroCarga(f"falta a variável {nome}")
    return v


# ─── Limpeza (mesmas regras de integracao-fdv/scripts/fdv_comum.py) ──────────
def txt(v):
    if v is None:
        return None
    if isinstance(v, float) and v.is_integer():
        v = int(v)
    v = re.sub(r"\s+", " ", str(v)).strip()
    return v or None


def mascarar_cpf(t):
    return RE_CPF.sub(MASCARA, t) if t else t


def cnpj_valido(v):
    c = re.sub(r"[^0-9A-Z]", "", (txt(v) or "").upper())
    if c.isdigit() and 11 < len(c) < 14:
        c = c.zfill(14)
    if not re.fullmatch(r"[0-9A-Z]{12}[0-9]{2}", c) or len(set(c)) == 1:
        return None
    pesos = [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]
    for n in (12, 13):
        resto = sum((ord(ch) - 48) * p for ch, p in zip(c[:n], pesos[13 - n:])) % 11
        if int(c[n]) != (0 if resto < 2 else 11 - resto):
            return None
    return c


def cnpj_empresa(v):
    c = cnpj_valido(v)
    if not c or not c.isdigit():
        raise ErroCarga(f"CNPJ da empresa inválido: {v!r}")
    return c


def num(v):
    if v is None or v == "":
        return None
    return format(Decimal(str(v)), "f")


def soma(*vs):
    tem = [Decimal(str(v)) for v in vs if v not in (None, "")]
    return format(sum(tem), "f") if tem else None


def dia(v):
    return str(v)[:10] if v else None


def digitos(v):
    d = re.sub(r"\D", "", txt(v) or "")
    return d or None


def ativo(dt_final):
    return dt_final is None or str(dt_final)[:10] > date.today().isoformat()


def pessoa_juridica(doc, *tipos_pessoa):
    """CNPJ válido de PJ, ou None. Pessoa física nunca sai com nome nem documento."""
    if any((t or "").upper() == "F" for t in tipos_pessoa):
        return None
    return cnpj_valido(doc)


# ─── Chamadas ────────────────────────────────────────────────────────────────
def http_json(url, headers, corpo=None, metodo="GET", tempo=300):
    data = json.dumps(corpo).encode("utf-8") if corpo is not None else None
    req = urllib.request.Request(url, data=data, method=metodo, headers=headers)
    try:
        with urllib.request.urlopen(req, timeout=tempo) as r:
            return json.loads(r.read() or b"null"), r.headers
    except urllib.error.HTTPError as e:
        raise ErroCarga(f"HTTP {e.code} em {url.split('?')[0]}: {e.read().decode('utf-8', 'replace')[:400]}")
    except urllib.error.URLError as e:
        raise ErroCarga(f"sem conexão com {url.split('?')[0]} ({e.reason})")


def focco(mnemonico):
    url = f"{FOCCO}{mnemonico}?chave={env('FOCCO_CHAVE')}"
    r, _ = http_json(url, {"Authorization": f"Bearer {env('FOCCO_TOKEN')}"})
    if not isinstance(r, dict) or r.get("failed") or (r.get("errorMessage") or "").strip():
        raise ErroCarga(f"Focco {mnemonico}: {(r or {}).get('errorMessage') or 'resposta inválida'}")
    return r.get("value") or []


def ler_fdv(caminho, contar=False):
    h = {"apikey": env("ANON_KEY"), "Authorization": f"Bearer {env('FDV_JWT')}", "Accept-Profile": "fdv"}
    if contar:
        h["Prefer"] = "count=exact"
    r, cab = http_json(env("SUPABASE_URL").rstrip("/") + "/rest/v1/" + caminho, h)
    if contar:
        return int((cab.get("content-range") or "*/0").split("/")[-1])
    return r


def rpc(funcao, corpo):
    chave = env("SUPABASE_SERVICE_ROLE_KEY")
    r, _ = http_json(env("SUPABASE_URL").rstrip("/") + f"/rest/v1/rpc/{funcao}",
                     {"apikey": chave, "Authorization": f"Bearer {chave}", "Content-Type": "application/json"},
                     corpo, "POST", 120)
    return r


def enviar(tabela, linhas, lote=1000):
    vistas = set()
    for l in linhas:
        k = (l["empresa_cnpj"], l["id_origem"])
        if k in vistas:
            raise ErroCarga(f"{tabela}: id repetido {l['id_origem']}")
        vistas.add(k)
    agora = datetime.now(timezone.utc)
    carga = f"{tabela}-focco-{agora:%Y%m%dT%H%M%S%f}"
    for l in linhas:
        l["sistema_origem"] = SISTEMA
        l.setdefault("atualizado_em", agora.isoformat())
    for i in range(0, len(linhas), lote):
        rpc("fdv_carregar", {"p_tabela": tabela, "p_linhas": linhas[i:i + lote], "p_carga_id": carga})
    return rpc("fdv_encerrar_carga", {"p_tabela": tabela, "p_carga_id": carga, "p_esperadas": len(linhas),
                                      "p_sistema": SISTEMA, "p_substituir": True})


# ─── Conversão ───────────────────────────────────────────────────────────────
def plano(rows):
    cod = {}
    for r in rows:
        cod[(r["plano"], r["id"])] = r["cta"] if r["plano"] == "contabil" else f"PF.{r['cta']}"
    out = []
    for r in rows:
        out.append({"empresa_cnpj": None, "id_origem": f"{r['plano']}:{r['id']}",
                    "codigo": cod[(r["plano"], r["id"])], "descricao": txt(r.get("descricao")),
                    "codigo_pai": cod.get((r["plano"], r.get("pai_id"))),
                    "natureza": txt(r.get("cod_nat")), "ativo": ativo(r.get("dt_final"))})
    return out


def centros(rows):
    cod = {r["id"]: str(r["cod"]) for r in rows}
    return [{"empresa_cnpj": None, "id_origem": str(r["id"]), "codigo": str(r["cod"]),
             "descricao": txt(r.get("descricao")), "codigo_pai": cod.get(r.get("pai_id")),
             "natureza": None, "ativo": ativo(r.get("dt_final"))} for r in rows]


def titulos(rows, lado, avisos):
    tit, rat = [], []
    for r in rows:
        emp = cnpj_empresa(r["empresa_cnpj"])
        if lado == "cp":
            fav_id, doc, tipos = r.get("cod_for"), r.get("for_cnpj") or r.get("cnpj_cpf"), (r.get("tp_pes"), r.get("for_tp_pes"))
            nome = r.get("for_nome")
        else:
            fav_id, doc, tipos = r.get("cod_cli"), r.get("est_cnpj") or r.get("cnpj_cpf"), (r.get("est_tp_pes"),)
            nome = r.get("est_nome")
        cnpj = pessoa_juridica(doc, *tipos)
        valor, aberto = Decimal(str(r.get("vlr_tit") or 0)), Decimal(str(r.get("vlr_ab") or 0))
        situacao = "baixado" if aberto <= 0 else "parcial" if aberto < valor else "aberto"
        categoria = f"PF.{r['plano_fin']}" if r.get("plano_fin") else txt(r.get("conta_ctab"))
        if not categoria:
            avisos.append(f"título {lado}:{r['id']} sem plano financeiro nem conta contábil")
        cc = txt(r.get("centro_custo"))
        idt = f"{lado}:{r['id']}"
        tit.append({"empresa_cnpj": emp, "id_origem": idt, "tipo": "pagar" if lado == "cp" else "receber",
                    "documento": txt(r.get("num_tit")), "parcela": txt(r.get("parc")),
                    "favorecido_id": txt(fav_id), "favorecido_cnpj": cnpj,
                    "favorecido_nome": mascarar_cpf(txt(nome)) if cnpj else None,
                    "data_emissao": dia(r.get("dt_emis")), "data_vencimento": dia(r.get("dt_vcto")),
                    "valor": num(r.get("vlr_tit")), "saldo_aberto": num(r.get("vlr_ab")), "situacao": situacao,
                    "categoria_padrao": categoria, "centro_custo_padrao": cc})
        rat.append({"empresa_cnpj": emp, "id_origem": f"{idt}|1", "id_titulo": idt,
                    "categoria_origem": categoria, "centro_custo": cc, "percentual_rateio": "100"})
    return tit, rat


def conta_bancaria(r, contas):
    if r.get("cod_bco") is None or not r.get("cod_conta_bco"):
        return None
    c = f"{int(r['cod_bco']):03d}-{txt(r.get('cod_age'))}-{txt(r['cod_conta_bco'])}"
    if txt(r.get("digito")):
        c += f"-{txt(r['digito'])}"
    return c if c in contas else None


def baixas(rows, lado, tipos_baixa, ids_titulos, contas, avisos, desconhecidos):
    out = []
    campo_tipo = "cod_tp_cp" if lado == "cp" else "cod_tp_cr"
    for r in rows:
        cod = txt(r.get(campo_tipo))
        if cod not in tipos_baixa:
            desconhecidos.add((lado, cod, txt(r.get("tp_mov") or r.get("cod_tp_mov")),
                               txt(r.get("indic_d_c")), txt(r.get("tipo_mov"))))
            continue
        idt = f"{lado}:{r['tit_cp_id' if lado == 'cp' else 'tit_cr_id']}"
        if idt not in ids_titulos:
            avisos.append(f"baixa {lado}:{r['id']} sem título {idt}")
            continue
        conta = conta_bancaria(r, contas)
        if r.get("cod_conta_bco") and not conta:
            avisos.append(f"baixa {lado}:{r['id']} com conta fora da lista: banco {r.get('cod_bco')} conta {r.get('cod_conta_bco')}")
        juros = soma(r.get("vlr_juro"), r.get("vlr_multa"))
        valor = Decimal(str(r.get("vlr_mov") or 0))
        principal = valor - Decimal(juros or 0) + Decimal(str(r.get("vlr_desc") or 0))
        linha = {"empresa_cnpj": cnpj_empresa(r["empresa_cnpj"]), "id_origem": f"{lado}:{r['id']}", "id_titulo": idt,
                 "data_pagamento": dia(r.get("dt_mov")), "forma_baixa": "banco" if conta else None,
                 "valor_principal": format(principal, "f"), "juros": juros, "desconto": num(r.get("vlr_desc")),
                 "valor": num(r.get("vlr_mov")), "conta_bancaria": conta, "lote_bancario": None, "situacao": "efetivada"}
        if lado == "cp":
            linha.update(pis_retido=num(r.get("vlr_pis_serv")), cofins_retido=num(r.get("vlr_cofins_serv")),
                         csll_retido=num(r.get("vlr_csll_serv")))
        else:
            linha.update(pis_retido=num(r.get("vlr_pis")), cofins_retido=num(r.get("vlr_cofins")),
                         csll_retido=num(r.get("vlr_csll")), ir_retido=num(r.get("vlr_irpj")),
                         iss_retido=num(r.get("vlr_issqn")))
        out.append(linha)
    return out


FINALIDADE = {1: "normal", 2: "complementar", 3: "ajuste", 4: "devolucao"}


def finalidade(r):
    try:
        return FINALIDADE.get(int(r.get("fin_nfe") or r.get("cod_finalidade_nfel") or 1), "normal")
    except (TypeError, ValueError):
        return "normal"


def notas_saida(rows):
    out = []
    for r in rows:
        if finalidade(r) == "devolucao":  # devolução de compra: mesma regra do Forwood, fica fora
            continue
        ch = digitos(r.get("chave_acesso_nfel"))
        cnpj = pessoa_juridica(r.get("cnpj_cpf_cli"), r.get("tipo_pes"))
        out.append({"empresa_cnpj": cnpj_empresa(r["empresa_cnpj"]), "id_origem": str(r["id"]),
                    "chave_nfe": ch, "numero_nf": txt(r.get("num_nf")), "serie": txt(r.get("serie")),
                    "sequencia": r.get("num_item"), "modelo": ch[20:22] if ch and len(ch) == 44 else None,
                    "finalidade_nfe": finalidade(r), "data_emissao": dia(r.get("dt_emis")),
                    "cfop": digitos(r.get("cfop")), "chave_nfe_referenciada": digitos(r.get("chave_ref")),
                    "cliente_codigo": txt(r.get("cod_cli")), "cliente_cnpj": cnpj,
                    "cliente_nome": mascarar_cpf(txt(r.get("nome"))) if cnpj else None,
                    "cliente_uf": txt(r.get("uf")), "cliente_municipio": txt(r.get("cidade")),
                    "sku": txt(r.get("cod_item")), "unidade": txt(r.get("cod_unid_med")),
                    "quantidade": num(r.get("qtde")), "valor_produto": num(r.get("vlr_bruto")),
                    "compoe_total": str(r.get("bonificado") or 0) != "1",
                    "desconto_item": num(r.get("vlr_desc")), "frete": num(r.get("vlr_frete")),
                    "seguro": num(r.get("vlr_seg")), "outras_despesas": num(r.get("vlr_desp_aces")),
                    "ipi": num(r.get("vlr_ipi")), "icms_st": num(r.get("vlr_sub_icms")), "icms": num(r.get("vlr_icms")),
                    "pis": num(r.get("vlr_pis")), "cofins": num(r.get("vlr_cofins")), "cbs": num(r.get("vlr_cbs")),
                    "ibs": soma(r.get("vlr_ibs_estadual"), r.get("vlr_ibs_municipal")),
                    "situacao": "cancelada" if r.get("dt_canc") else "autorizada"})
    return out


def notas_entrada(rows):
    out = []
    for r in rows:
        ch = digitos(r.get("chave_acesso_nfel"))
        cfop = digitos(r.get("cfop"))
        cnpj = pessoa_juridica(r.get("cnpj_cpf"), r.get("tp_pes"))
        out.append({"empresa_cnpj": cnpj_empresa(r["empresa_cnpj"]), "id_origem": str(r["id"]),
                    "chave_nfe": ch, "numero_nf": txt(r.get("num_nf")), "sequencia": r.get("num_ite"),
                    "modelo": ch[20:22] if ch and len(ch) == 44 else None,
                    "finalidade_nfe": "devolucao" if cfop in CFOP_DEVOL_CLIENTE else finalidade(r),
                    "data_emissao": dia(r.get("dt_emis")), "data_entrada": dia(r.get("dt_ent")), "cfop": cfop,
                    "chave_nfe_referenciada": digitos(r.get("chave_ref")),
                    "fornecedor_codigo": txt(r.get("cod_for")), "fornecedor_cnpj": cnpj,
                    "fornecedor_nome": mascarar_cpf(txt(r.get("nome"))) if cnpj else None,
                    "sku": txt(r.get("cod_item")), "produto_descricao": mascarar_cpf(txt(r.get("descricao"))),
                    "ncm": digitos(r.get("ncm")), "unidade": txt(r.get("cod_unid_med")),
                    "quantidade": num(r.get("qtde")), "valor_produto": num(r.get("vlr_total")),
                    "desconto_item": num(r.get("vlr_desc")), "frete": num(r.get("vlr_frete")),
                    "icms": num(r.get("vlr_icms")), "ipi": num(r.get("vlr_ipi")), "pis": num(r.get("vlr_pis")),
                    "cofins": num(r.get("vlr_cofins")), "cbs": num(r.get("vlr_cbs")),
                    "ibs": soma(r.get("vlr_ibs_est"), r.get("vlr_ibs_mun")),
                    "destinacao": txt(r.get("tipo_item")),
                    "situacao": "cancelada" if str(r.get("cancelada") or 0) == "1" else "autorizada"})
    return out


# ─── Rodada ──────────────────────────────────────────────────────────────────
def lista_env(nome):
    return {c.strip() for c in env(nome, False).split(",") if c.strip()}


def rodar(gravar=True, forcar=False):
    log("início")
    avisos, desconhecidos, erros = [], set(), []
    empresa = None

    def buscar(m):
        try:
            v = focco(m)
            log(f"{m}: {len(v)} linhas")
            return v
        except ErroCarga as e:
            erros.append(str(e))
            return None

    dados = {m: buscar(m) for m in ("fdvplano", "fdvcc", "fdvtitcp", "fdvtitcr", "fdvbxcp", "fdvbxcr", "fdvnfs", "fdvnfe")}
    contas = {c["conta_bancaria"] for c in (ler_fdv("saldo_inicial_contas?select=conta_bancaria") or [])}

    tabelas = {}
    for lado, m in (("cp", "fdvtitcp"), ("cr", "fdvtitcr")):
        if dados[m] is not None:
            t, r = titulos(dados[m], lado, avisos)
            tabelas.setdefault("titulos", []).extend(t)
            tabelas.setdefault("titulo_rateios", []).extend(r)
            empresa = empresa or (t[0]["empresa_cnpj"] if t else None)
    if dados["fdvtitcp"] is None or dados["fdvtitcr"] is None:
        tabelas.pop("titulos", None), tabelas.pop("titulo_rateios", None)
    ids = {t["id_origem"] for t in tabelas.get("titulos", [])}
    if dados["fdvbxcp"] is not None and dados["fdvbxcr"] is not None and "titulos" in tabelas:
        tabelas["titulo_baixas"] = (
            baixas(dados["fdvbxcp"], "cp", lista_env("FDV_TIPOS_BAIXA_CP"), ids, contas, avisos, desconhecidos) +
            baixas(dados["fdvbxcr"], "cr", lista_env("FDV_TIPOS_BAIXA_CR"), ids, contas, avisos, desconhecidos))
    if dados["fdvnfs"] is not None:
        tabelas["nf_saida_itens"] = notas_saida(dados["fdvnfs"])
    if dados["fdvnfe"] is not None:
        tabelas["nf_entrada_itens"] = notas_entrada(dados["fdvnfe"])
    # plano e centros não trazem empresa: valem para a matriz (é o mesmo cadastro do Focco)
    empresa = empresa or "25109467000103"
    if dados["fdvplano"] is not None:
        tabelas["plano_contas"] = [dict(l, empresa_cnpj=empresa) for l in plano(dados["fdvplano"])]
    if dados["fdvcc"] is not None:
        tabelas["centros_custo"] = [dict(l, empresa_cnpj=empresa) for l in centros(dados["fdvcc"])]

    for d in sorted(desconhecidos, key=str):
        avisos.append(f"movimento não classificado como baixa (lado, código, tp_mov, D/C, descrição): {d}")

    ordem = ["plano_contas", "centros_custo", "titulos", "titulo_rateios", "titulo_baixas",
             "nf_saida_itens", "nf_entrada_itens"]
    for tabela in ordem:
        linhas = tabelas.get(tabela)
        if linhas is None:
            continue
        antes = ler_fdv(f"{tabela}?select=id_origem&sistema_origem=eq.focco&limit=1", contar=True)
        if not linhas:
            if antes:
                erros.append(f"{tabela}: Focco voltou vazio e a base tem {antes}. Nada foi apagado")
            else:
                log(f"{tabela}: vazio, nada a gravar")
            continue
        if antes and len(linhas) < antes * 0.9 and not forcar:
            erros.append(f"{tabela}: veio {len(linhas)} e a base tem {antes} (caiu mais de 10%). Não gravei. "
                         "Se estiver certo, rode com --forcar")
            continue
        if not gravar:
            log(f"{tabela}: {len(linhas)} linhas prontas (teste, não gravado). Ex.: {json.dumps(linhas[0], ensure_ascii=False)[:300]}")
            continue
        try:
            r = enviar(tabela, linhas)
            log(f"{tabela}: {r['linhas']} gravadas, {r['removidas']} removidas, {r['total']} no total")
        except ErroCarga as e:
            erros.append(f"{tabela}: {e}")

    for a in avisos[:50]:
        log(f"AVISO {a}")
    if len(avisos) > 50:
        log(f"AVISO ... mais {len(avisos) - 50} avisos")
    for e in erros:
        log(f"ERRO {e}")
    log(f"fim: {len(erros)} erros, {len(avisos)} avisos")
    return not erros


def proxima(hora):
    h, m = (int(x) for x in hora.split(":"))
    agora = datetime.now(BRASILIA)
    alvo = agora.replace(hour=h, minute=m, second=0, microsecond=0)
    return alvo if alvo > agora else alvo + timedelta(days=1)


def main():
    args = set(sys.argv[1:])
    if "--testar" in args:
        sys.exit(0 if rodar(gravar=False) else 1)
    if "--agora" in args:
        sys.exit(0 if rodar(forcar="--forcar" in args) else 1)
    hora = env("FDV_HORA", False) or "05:00"
    log(f"robô ligado, roda todo dia às {hora} (Brasília)")
    while True:
        alvo = proxima(hora)
        log(f"próxima rodada: {alvo:%d/%m %H:%M}")
        time.sleep(max(1, (alvo - datetime.now(BRASILIA)).total_seconds()))
        try:
            rodar()
        except Exception as e:  # o robô não pode morrer: loga e espera o dia seguinte
            log(f"ERRO inesperado: {e!r}")


if __name__ == "__main__":
    main()
