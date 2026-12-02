-- =====================================================================
-- BIP: medidas das embalagens (cubagem) para a aba "Programação"
-- 1 linha por PRODUTO + TIPO DE PACOTE (MESA, CADEIRA, CONJUNTO, COLUNA...),
-- mesmos rótulos usados em loading_order_items.package_label.
-- m³ do pacote = altura × largura × comprimento. Medidas nulas = "sem medida".
-- Acesso: quem tem perfil no BIP (bip.has_access). Idempotente.
-- Pré-requisito: bip_motoristas_caminhoes.sql (cria bip.touch_updated).
-- =====================================================================

create table if not exists bip.embalagens (
  id             uuid primary key default gen_random_uuid(),
  product_id     uuid not null references bip.products(id) on delete cascade,
  tipo_pacote    text not null default 'CONJUNTO',
  altura_m       numeric(6,3) check (altura_m is null or altura_m > 0),
  largura_m      numeric(6,3) check (largura_m is null or largura_m > 0),
  comprimento_m  numeric(6,3) check (comprimento_m is null or comprimento_m > 0),
  und_por_pacote integer not null default 1 check (und_por_pacote > 0),
  ativo          boolean not null default true,
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now(),
  created_by     uuid default auth.uid() references auth.users(id) on delete set null
);
create unique index if not exists idx_bip_embalagens_prod_tipo on bip.embalagens (product_id, upper(btrim(tipo_pacote)));

drop trigger if exists trg_bip_embalagens_touch on bip.embalagens;
create trigger trg_bip_embalagens_touch before update on bip.embalagens
  for each row execute function bip.touch_updated();

grant select, insert, update, delete on bip.embalagens to authenticated, service_role;
alter table bip.embalagens enable row level security;

drop policy if exists "bip embalagens select" on bip.embalagens;
drop policy if exists "bip embalagens insert" on bip.embalagens;
drop policy if exists "bip embalagens update" on bip.embalagens;
drop policy if exists "bip embalagens delete" on bip.embalagens;
create policy "bip embalagens select" on bip.embalagens for select to authenticated
  using (bip.has_access((select auth.uid())));
create policy "bip embalagens insert" on bip.embalagens for insert to authenticated
  with check (bip.has_access((select auth.uid())));
create policy "bip embalagens update" on bip.embalagens for update to authenticated
  using (bip.has_access((select auth.uid()))) with check (bip.has_access((select auth.uid())));
create policy "bip embalagens delete" on bip.embalagens for delete to authenticated
  using (bip.has_access((select auth.uid())));

-- ---------------------------------------------------------------------
-- Carga inicial da planilha do Daniel (gerada por script)
-- NÃO importados / revisar:
--   CJA 05, CJA 03, CJA 01: apelido sem produto equivalente no BIP
--   1301007: und/embalagem "600 a 700" -> importado sem medida
--   14010188 CONJUNTO: descrição sem MESA/CADEIRA (caixa igual à de cadeira), conferir tipo
--   1401432: parece digitação de 14010432; criado como produto novo, conferir
--   CJA06 -> 1301301, CJA 04 -> 1301302, CJP-01 -> 1301307 (casados pela descrição)
-- ---------------------------------------------------------------------
-- produtos da planilha que ainda não existiam no BIP
insert into bip.products (code, name) values
  ('14010198', 'CONJ REF TRIP 1M 8CAD AZUL JUV'),
  ('14010381', 'CONJ COL 1MESA 4CAD EVOL VERM JUV'),
  ('14010386', 'BANCO LONGARINA 3LUG DESM AZUL ADULTO'),
  ('14010398', 'CONJ HEXAG BIP 1M COL 6 CAD 29X58 AZUL FDE JUV'),
  ('14010411', 'CONJ HEXAG BIP 1M COL 6 CAD 29X58 VERM FDE JUV'),
  ('14010416', 'CONJ REF ELO TOK BIP 4LUG 1,2 AZ FDE ADULTO'),
  ('14010419', 'CONJ HEX INF EMP 6M PÉ ARC E 6 CAD 1M CENT COLR'),
  ('1405045', 'CADEIRA EVO PE PP 29X58 AZUL'),
  ('1401432', 'MESA CENTRAL RED PENT INF')
on conflict (code) do nothing;

-- medidas por produto + tipo de pacote (planilha "Planilha calculo m3.xlsx", 02/12/2026)
insert into bip.embalagens (product_id, tipo_pacote, altura_m, largura_m, comprimento_m, und_por_pacote)
select p.id, v.tipo, v.a, v.l, v.c, coalesce(v.und, 1) from (values
  ('1301301', 'CONJUNTO', 0.93::numeric, 0.53::numeric, 0.68::numeric, 2::int),
  ('1301302', 'CONJUNTO', 0.82::numeric, 0.53::numeric, 0.66::numeric, 2::int),
  ('1301307', 'CONJUNTO', 0.87::numeric, 1.26::numeric, 0.83::numeric, 2::int),
  ('1201408', 'MESA', 0.81::numeric, 0.99::numeric, 0.64::numeric, 2::int),
  ('1301007', 'CONJUNTO', null::numeric, null::numeric, null::numeric, null::int),
  ('1301008', 'CONJUNTO', 0.9::numeric, 0.53::numeric, 0.68::numeric, 2::int),
  ('1301009', 'CONJUNTO', 0.89::numeric, 0.52::numeric, 0.67::numeric, 2::int),
  ('1301010', 'CONJUNTO', 0.81::numeric, 0.51::numeric, 0.64::numeric, 2::int),
  ('1301011', 'CONJUNTO', 0.84::numeric, 0.49::numeric, 0.7::numeric, 2::int),
  ('1301012', 'CONJUNTO', 0.64::numeric, 0.53::numeric, 0.67::numeric, 2::int),
  ('1301306', 'CONJUNTO', 0.93::numeric, 0.52::numeric, 0.68::numeric, 2::int),
  ('1301308', 'CONJUNTO', 0.84::numeric, 0.59::numeric, 0.7::numeric, 2::int),
  ('1301309', 'CONJUNTO', 0.82::numeric, 0.54::numeric, 0.75::numeric, 2::int),
  ('1301311', 'CONJUNTO', 0.88::numeric, 0.71::numeric, 0.53::numeric, 2::int),
  ('1301312', 'CONJUNTO', 0.5::numeric, 0.83::numeric, 0.83::numeric, 2::int),
  ('14010188', 'MESA', 0.2::numeric, 0.82::numeric, 0.86::numeric, 2::int),
  ('14010188', 'CONJUNTO', 0.77::numeric, 0.52::numeric, 0.42::numeric, 4::int),
  ('14010191', 'MESA', 0.52::numeric, 0.71::numeric, 0.64::numeric, 2::int),
  ('14010191', 'CADEIRA', 0.77::numeric, 0.52::numeric, 0.42::numeric, 4::int),
  ('14010191', 'MESA CENTRAL', 0.5::numeric, 0.55::numeric, 0.75::numeric, 2::int),
  ('14010198', 'CONJUNTO', null::numeric, null::numeric, null::numeric, null::int),
  ('14010203', 'MESA', 0.33::numeric, 0.83::numeric, 1.26::numeric, 2::int),
  ('14010203', 'CADEIRA', 0.52::numeric, 0.41::numeric, 0.95::numeric, 2::int),
  ('14010276', 'MESA', 2.4::numeric, 0.83::numeric, 0.35::numeric, 2::int),
  ('14010276', 'CADEIRA', 0.52::numeric, 0.41::numeric, 0.95::numeric, 2::int),
  ('14010329', 'MESA', 0.29::numeric, 1.22::numeric, 1.22::numeric, 2::int),
  ('14010329', 'CADEIRA', 0.77::numeric, 0.52::numeric, 0.42::numeric, 4::int),
  ('14010362', 'MESA', 0.32::numeric, 0.85::numeric, 2.46::numeric, 2::int),
  ('14010362', 'CADEIRA', 0.77::numeric, 0.52::numeric, 0.42::numeric, 4::int),
  ('14010366', 'BANCO', null::numeric, null::numeric, null::numeric, null::int),
  ('14010374', 'MESA', 0.32::numeric, 0.85::numeric, 2.46::numeric, 2::int),
  ('14010374', 'CADEIRA', 0.77::numeric, 0.52::numeric, 0.42::numeric, 2::int),
  ('14010375', 'MESA', 0.32::numeric, 0.85::numeric, 2.46::numeric, 2::int),
  ('14010375', 'CADEIRA', 0.77::numeric, 0.52::numeric, 0.42::numeric, 2::int),
  ('14010381', 'CONJUNTO', null::numeric, null::numeric, null::numeric, null::int),
  ('14010386', 'BANCO', null::numeric, null::numeric, null::numeric, null::int),
  ('14010387', 'CONJUNTO', null::numeric, null::numeric, null::numeric, null::int),
  ('14010389', 'CONJUNTO', 0.89::numeric, 0.5::numeric, 0.67::numeric, 2::int),
  ('14010393', 'MESA', 0.2::numeric, 0.87::numeric, 0.83::numeric, 2::int),
  ('14010393', 'CADEIRA', 0.41::numeric, 0.6::numeric, 0.94::numeric, 2::int),
  ('14010396', 'CONJUNTO', null::numeric, null::numeric, null::numeric, null::int),
  ('14010398', 'CONJUNTO', null::numeric, null::numeric, null::numeric, null::int),
  ('14010404', 'MESA', 0.32::numeric, 0.85::numeric, 2.46::numeric, 2::int),
  ('14010404', 'CADEIRA', 0.77::numeric, 0.52::numeric, 0.42::numeric, 4::int),
  ('14010411', 'CONJUNTO', null::numeric, null::numeric, null::numeric, null::int),
  ('14010412', 'CONJUNTO', null::numeric, null::numeric, null::numeric, null::int),
  ('14010414', 'MESA', 0.23::numeric, 1.25::numeric, 1.25::numeric, 2::int),
  ('14010414', 'CADEIRA', 0.52::numeric, 0.41::numeric, 0.95::numeric, 2::int),
  ('14010416', 'CONJUNTO', null::numeric, null::numeric, null::numeric, null::int),
  ('14010419', 'CADEIRA', 1.22::numeric, 0.46::numeric, 0.8::numeric, 11::int),
  ('1405020', 'CONJUNTO', null::numeric, null::numeric, null::numeric, null::int),
  ('1405021', 'CONJUNTO', null::numeric, null::numeric, null::numeric, null::int),
  ('1405024', 'CONJUNTO', null::numeric, null::numeric, null::numeric, null::int),
  ('1405025', 'CONJUNTO', null::numeric, null::numeric, null::numeric, null::int),
  ('1405045', 'CADEIRA', null::numeric, null::numeric, null::numeric, null::int),
  ('1405065', 'CADEIRA', 0.42::numeric, 0.52::numeric, 0.97::numeric, 2::int),
  ('1406038', 'MESA', null::numeric, null::numeric, null::numeric, null::int),
  ('1406039', 'MESA', 0.24::numeric, 0.86::numeric, 1.29::numeric, 2::int),
  ('1406040', 'MESA', 0.64::numeric, 0.87::numeric, 0.84::numeric, 2::int),
  ('1401432', 'MESA CENTRAL', 0.63::numeric, 0.49::numeric, 0.5::numeric, 2::int),
  ('14010432', 'MESA', 0.73::numeric, 0.79::numeric, 0.46::numeric, 2::int),
  ('14010426', 'MESA', 0.18::numeric, 0.85::numeric, 0.87::numeric, 2::int),
  ('14010438', 'MESA', null::numeric, null::numeric, null::numeric, null::int),
  ('14010438', 'TAMPO', 0.21::numeric, 0.66::numeric, 0.86::numeric, 4::int),
  ('14010438', 'CADEIRA', null::numeric, null::numeric, null::numeric, null::int),
  ('14010438', 'COLUNA', 0.2::numeric, 0.37::numeric, 0.88::numeric, 16::int),
  ('14010438', 'TRAVESSA', 0.1::numeric, 1.32::numeric, 0.15::numeric, 10::int),
  ('14010444', 'MESA', 0.35::numeric, 0.83::numeric, 3.5::numeric, 2::int),
  ('14010444', 'CADEIRA', null::numeric, null::numeric, null::numeric, null::int),
  ('1405030', 'CONJUNTO', 0.86::numeric, 0.61::numeric, 0.51::numeric, 1::int)
) v(code, tipo, a, l, c, und)
join bip.products p on p.code = v.code
on conflict do nothing;

notify pgrst, 'reload schema';

-- =====================================================================
-- REVERSÃO
--   drop table if exists bip.embalagens;
--   delete from bip.products where code in ('14010198','14010381','14010386','14010398',
--     '14010411','14010416','14010419','1405045','1401432')
--     and not exists (select 1 from bip.loading_order_items i where i.product_id = bip.products.id);
-- =====================================================================
