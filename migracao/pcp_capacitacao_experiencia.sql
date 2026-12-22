-- ============================================================
-- PCP / Cronoanálise: capacitação por experiência
-- Pedido do Goubiah (PCP), 22/12/2026, "Prompt SMERP capacitação por experiência"
--
-- O que cria:
--   1) pcp.quadro_setores  : setores com pessoas mín/máx (produção e apoio)
--   2) pcp.quadro_postos   : máquinas/postos de cada setor, pessoas, código, centro de custo
--   3) pcp.operadores      : + vínculo, setor, postos, admissão, função, líder, turno, free lance
--   4) pcp.capacitacao_config : régua de níveis (editável só por admin)
--   5) pcp.operador_notas  : nota técnica 0 a 4 por posto, com histórico (só líder/PCP/admin vê)
--   6) pcp.treinamentos    : duplas instrutor x aprendiz, 4 etapas, máx 2 aprendizes
--   7) pcp.solucoes        : banco "Como resolver" + bucket privado pcp-solucoes
--   8) pcp.relatorio_experiencia() : tempos da cronoanálise por colaborador/nível/vínculo
--
-- Dados iniciais:
--   - setores e postos das planilhas do Goubiah (Equipe por setor, Alocação CJA-06 v4)
--   - setor principal e free lances pela planilha "Equipe por setor e experiência"
--   - admissão copiada do painel RH (só a data): 97 por nome igual + 23 conferidos à mão
--
-- Não apaga nada. Idempotente (pode rodar de novo).
-- Reversão no fim do arquivo.
-- ============================================================

-- ---------- helpers de papel ----------
create or replace function pcp.is_admin_pcp(_user_id uuid)
returns boolean language sql stable security definer set search_path = pcp, public
as $$ select exists (select 1 from pcp.user_roles where user_id = _user_id and role = 'admin') $$;

-- quem pode ver e dar notas / acompanhar treinamento: admin, analista PCP e supervisor (líder)
create or replace function pcp.pode_avaliar(_user_id uuid)
returns boolean language sql stable security definer set search_path = pcp, public
as $$ select exists (select 1 from pcp.user_roles where user_id = _user_id and role in ('admin','analista_pcp','supervisor')) $$;

revoke all on function pcp.is_admin_pcp(uuid) from public, anon;
revoke all on function pcp.pode_avaliar(uuid) from public, anon;
grant execute on function pcp.is_admin_pcp(uuid) to authenticated, service_role;
grant execute on function pcp.pode_avaliar(uuid) to authenticated, service_role;

create or replace function pcp.cap_touch_updated()
returns trigger language plpgsql as $$ begin new.updated_at := now(); return new; end $$;

-- ============================================================
-- 1) Quadro de setores
-- ============================================================
create table if not exists pcp.quadro_setores (
  id uuid primary key default gen_random_uuid(),
  nome text not null unique,
  setor_codigo text,                       -- liga ao pcp.setores (210, 212...) quando é produção
  tipo text not null default 'producao' check (tipo in ('producao','apoio')),
  pessoas_min int check (pessoas_min is null or pessoas_min >= 0),
  pessoas_max int check (pessoas_max is null or pessoas_max >= 0),
  centro_custo text,
  ordem int not null default 100,
  ativo boolean not null default true,
  observacao text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  created_by uuid default auth.uid() references auth.users(id) on delete set null
);

-- ============================================================
-- 2) Postos / máquinas do quadro
-- ============================================================
create table if not exists pcp.quadro_postos (
  id uuid primary key default gen_random_uuid(),
  setor_id uuid not null references pcp.quadro_setores(id) on delete cascade,
  codigo text,
  nome text not null,
  linha text,                               -- Mesa, Cadeira, Embaladeira (Montagem)
  funcao text,                              -- função necessária
  pessoas int not null default 1 check (pessoas >= 0),
  unidade text not null default 'pessoa' check (unidade in ('pessoa','dupla')),
  centro_custo text,
  recurso_id uuid references pcp.recursos(id) on delete set null,  -- máquina da cronoanálise
  ordem int not null default 100,
  ativo boolean not null default true,
  observacao text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  created_by uuid default auth.uid() references auth.users(id) on delete set null,
  unique (setor_id, nome)
);
create index if not exists idx_pcp_quadro_postos_setor on pcp.quadro_postos(setor_id);

-- ============================================================
-- 3) Operadores: campos novos
-- ============================================================
alter table pcp.operadores
  add column if not exists vinculo text not null default 'CLT',
  add column if not exists setor_id uuid references pcp.quadro_setores(id) on delete set null,
  add column if not exists setores_secundarios uuid[] not null default '{}',
  add column if not exists posto_principal_id uuid references pcp.quadro_postos(id) on delete set null,
  add column if not exists postos_secundarios uuid[] not null default '{}',
  add column if not exists admissao date,
  add column if not exists admissao_origem text,          -- 'rh' | 'manual'
  add column if not exists inicio_funcao date,
  add column if not exists lider_id uuid references pcp.operadores(id) on delete set null,
  add column if not exists turno text,
  add column if not exists atividade text,                -- free lance / chapa
  add column if not exists primeiro_dia date,             -- free lance / chapa
  add column if not exists dias_trabalhados int,          -- free lance / chapa (22 dias = 1 mês)
  add column if not exists setor_confirmar boolean not null default false,
  add column if not exists observacao_cap text,
  add column if not exists updated_cap_at timestamptz;

do $$ begin
  alter table pcp.operadores add constraint operadores_vinculo_chk
    check (vinculo in ('CLT','Free lance','Chapa','Terceiro'));
exception when duplicate_object then null; end $$;
do $$ begin
  alter table pcp.operadores add constraint operadores_dias_chk
    check (dias_trabalhados is null or dias_trabalhados >= 0);
exception when duplicate_object then null; end $$;

create index if not exists idx_pcp_operadores_setor on pcp.operadores(setor_id);

-- ============================================================
-- 4) Régua de níveis
-- ============================================================
create table if not exists pcp.capacitacao_config (
  id int primary key default 1 check (id = 1),
  meses_desenvolvimento int not null default 3,
  meses_experiente int not null default 6,
  meses_senior int not null default 9,
  meses_master int not null default 12,
  meses_min_instrutor int not null default 6,
  nota_min_instrutor int not null default 3 check (nota_min_instrutor between 0 and 4),
  dias_por_mes int not null default 22 check (dias_por_mes > 0),
  max_aprendizes int not null default 2 check (max_aprendizes > 0),
  updated_at timestamptz not null default now(),
  updated_by uuid default auth.uid() references auth.users(id) on delete set null,
  check (meses_desenvolvimento < meses_experiente and meses_experiente < meses_senior and meses_senior < meses_master)
);
insert into pcp.capacitacao_config (id) values (1) on conflict (id) do nothing;

-- ============================================================
-- 5) Notas técnicas (histórico: só insere, nunca edita)
-- ============================================================
create table if not exists pcp.operador_notas (
  id uuid primary key default gen_random_uuid(),
  operador_id uuid not null references pcp.operadores(id) on delete cascade,
  posto_id uuid not null references pcp.quadro_postos(id) on delete cascade,
  nota smallint not null check (nota between 0 and 4),
  observacao text,
  avaliador_nome text,
  avaliado_em timestamptz not null default now(),
  created_by uuid default auth.uid() references auth.users(id) on delete set null
);
create index if not exists idx_pcp_notas_op_posto on pcp.operador_notas(operador_id, posto_id, avaliado_em desc);

create or replace view pcp.v_notas_atuais with (security_invoker = true) as
select distinct on (operador_id, posto_id)
  id, operador_id, posto_id, nota, observacao, avaliador_nome, avaliado_em
from pcp.operador_notas
order by operador_id, posto_id, avaliado_em desc;

-- ============================================================
-- 6) Treinamentos (duplas)
-- ============================================================
create table if not exists pcp.treinamentos (
  id uuid primary key default gen_random_uuid(),
  aprendiz_id uuid not null references pcp.operadores(id) on delete cascade,
  instrutor_id uuid not null references pcp.operadores(id) on delete cascade,
  posto_id uuid references pcp.quadro_postos(id) on delete set null,
  etapa smallint not null default 1 check (etapa between 1 and 4),  -- 1 observa, 2 faz com ajuda, 3 faz com conferência, 4 faz sozinho
  status text not null default 'ativo' check (status in ('ativo','concluido','cancelado')),
  inicio date not null default current_date,
  fim date,
  confirmado_nome text,
  observacao text,
  historico jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  created_by uuid default auth.uid() references auth.users(id) on delete set null,
  check (aprendiz_id <> instrutor_id)
);
create index if not exists idx_pcp_trein_instrutor on pcp.treinamentos(instrutor_id) where status = 'ativo';

-- no máximo N aprendizes ativos por instrutor (N vem da régua)
create or replace function pcp.trein_limite()
returns trigger language plpgsql security definer set search_path = pcp, public as $$
declare v_max int; v_n int;
begin
  if new.status <> 'ativo' then return new; end if;
  select max_aprendizes into v_max from pcp.capacitacao_config where id = 1;
  select count(*) into v_n from pcp.treinamentos
   where instrutor_id = new.instrutor_id and status = 'ativo' and id <> new.id;
  if v_n >= coalesce(v_max, 2) then
    raise exception 'Este instrutor já tem % aprendizes ao mesmo tempo (máximo %).', v_n, coalesce(v_max, 2);
  end if;
  return new;
end $$;

-- ============================================================
-- 7) Banco de soluções "Como resolver"
-- ============================================================
create table if not exists pcp.solucoes (
  id uuid primary key default gen_random_uuid(),
  setor_id uuid references pcp.quadro_setores(id) on delete set null,
  posto_id uuid references pcp.quadro_postos(id) on delete set null,
  problema text not null,
  sinais text,
  causa_provavel text,
  verificar_primeiro text,
  acao text,
  quando_parar text,
  midias text[] not null default '{}',     -- caminhos no bucket pcp-solucoes
  link_video text,
  autor_operador_id uuid references pcp.operadores(id) on delete set null,
  autor_nome text,
  requer_aprovacao_tecnica boolean not null default false,  -- parâmetro de máquina ou segurança
  status text not null default 'aguardando_lider'
    check (status in ('aguardando_lider','aguardando_tecnica','publicado','recusado')),
  aprovado_lider_nome text,
  aprovado_lider_em timestamptz,
  aprovado_tecnica_nome text,
  aprovado_tecnica_em timestamptz,
  motivo_recusa text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  created_by uuid default auth.uid() references auth.users(id) on delete set null
);
create index if not exists idx_pcp_solucoes_posto on pcp.solucoes(posto_id);

-- regra de publicação: com parâmetro/segurança só publica depois da aprovação técnica (admin)
create or replace function pcp.solucoes_regra()
returns trigger language plpgsql security definer set search_path = pcp, public as $$
begin
  if new.status = 'publicado' and (tg_op = 'INSERT' or old.status <> 'publicado') then
    if not pcp.pode_avaliar(auth.uid()) then
      raise exception 'Só o líder, o PCP ou o admin publica uma solução.';
    end if;
    if new.requer_aprovacao_tecnica and new.aprovado_tecnica_em is null then
      raise exception 'Mexe em parâmetro de máquina ou segurança: precisa da aprovação técnica antes.';
    end if;
  end if;
  if new.aprovado_tecnica_em is not null and (tg_op = 'INSERT' or old.aprovado_tecnica_em is null) then
    if not pcp.is_admin_pcp(auth.uid()) then
      raise exception 'Aprovação técnica (engenharia / segurança) é só para admin.';
    end if;
  end if;
  return new;
end $$;

-- ---------- triggers ----------
drop trigger if exists trg_quadro_setores_upd on pcp.quadro_setores;
create trigger trg_quadro_setores_upd before update on pcp.quadro_setores for each row execute function pcp.cap_touch_updated();
drop trigger if exists trg_quadro_postos_upd on pcp.quadro_postos;
create trigger trg_quadro_postos_upd before update on pcp.quadro_postos for each row execute function pcp.cap_touch_updated();
drop trigger if exists trg_treinamentos_upd on pcp.treinamentos;
create trigger trg_treinamentos_upd before update on pcp.treinamentos for each row execute function pcp.cap_touch_updated();
drop trigger if exists trg_treinamentos_limite on pcp.treinamentos;
create trigger trg_treinamentos_limite before insert or update of status, instrutor_id on pcp.treinamentos for each row execute function pcp.trein_limite();
drop trigger if exists trg_solucoes_upd on pcp.solucoes;
create trigger trg_solucoes_upd before update on pcp.solucoes for each row execute function pcp.cap_touch_updated();
drop trigger if exists trg_solucoes_regra on pcp.solucoes;
create trigger trg_solucoes_regra before insert or update on pcp.solucoes for each row execute function pcp.solucoes_regra();

-- ============================================================
-- RLS
-- ============================================================
alter table pcp.quadro_setores enable row level security;
alter table pcp.quadro_postos enable row level security;
alter table pcp.capacitacao_config enable row level security;
alter table pcp.operador_notas enable row level security;
alter table pcp.treinamentos enable row level security;
alter table pcp.solucoes enable row level security;

-- setores e postos: todos do PCP leem, PCP/admin editam
drop policy if exists "cap setores leitura" on pcp.quadro_setores;
create policy "cap setores leitura" on pcp.quadro_setores for select to authenticated using (pcp.has_access(auth.uid()));
drop policy if exists "cap setores escrita" on pcp.quadro_setores;
create policy "cap setores escrita" on pcp.quadro_setores for all to authenticated
  using (pcp.is_pcp(auth.uid())) with check (pcp.is_pcp(auth.uid()));

drop policy if exists "cap postos leitura" on pcp.quadro_postos;
create policy "cap postos leitura" on pcp.quadro_postos for select to authenticated using (pcp.has_access(auth.uid()));
drop policy if exists "cap postos escrita" on pcp.quadro_postos;
create policy "cap postos escrita" on pcp.quadro_postos for all to authenticated
  using (pcp.is_pcp(auth.uid())) with check (pcp.is_pcp(auth.uid()));

-- régua: todos leem, só admin altera
drop policy if exists "cap config leitura" on pcp.capacitacao_config;
create policy "cap config leitura" on pcp.capacitacao_config for select to authenticated using (pcp.has_access(auth.uid()));
drop policy if exists "cap config admin" on pcp.capacitacao_config;
create policy "cap config admin" on pcp.capacitacao_config for update to authenticated
  using (pcp.is_admin_pcp(auth.uid())) with check (pcp.is_admin_pcp(auth.uid()));

-- notas: só líder (supervisor), PCP e admin veem e lançam; ninguém edita, só admin apaga
drop policy if exists "cap notas leitura" on pcp.operador_notas;
create policy "cap notas leitura" on pcp.operador_notas for select to authenticated using (pcp.pode_avaliar(auth.uid()));
drop policy if exists "cap notas insere" on pcp.operador_notas;
create policy "cap notas insere" on pcp.operador_notas for insert to authenticated with check (pcp.pode_avaliar(auth.uid()));
drop policy if exists "cap notas apaga" on pcp.operador_notas;
create policy "cap notas apaga" on pcp.operador_notas for delete to authenticated using (pcp.is_admin_pcp(auth.uid()));

-- treinamentos: líder, PCP e admin
drop policy if exists "cap trein leitura" on pcp.treinamentos;
create policy "cap trein leitura" on pcp.treinamentos for select to authenticated using (pcp.pode_avaliar(auth.uid()));
drop policy if exists "cap trein escrita" on pcp.treinamentos;
create policy "cap trein escrita" on pcp.treinamentos for all to authenticated
  using (pcp.pode_avaliar(auth.uid())) with check (pcp.pode_avaliar(auth.uid()));

-- soluções: publicadas todos leem; quem criou vê as suas; líder/PCP/admin veem tudo
drop policy if exists "cap solucoes leitura" on pcp.solucoes;
create policy "cap solucoes leitura" on pcp.solucoes for select to authenticated using (
  pcp.has_access(auth.uid()) and (status = 'publicado' or created_by = auth.uid() or pcp.pode_avaliar(auth.uid())));
drop policy if exists "cap solucoes insere" on pcp.solucoes;
create policy "cap solucoes insere" on pcp.solucoes for insert to authenticated with check (pcp.has_access(auth.uid()));
drop policy if exists "cap solucoes edita" on pcp.solucoes;
create policy "cap solucoes edita" on pcp.solucoes for update to authenticated using (
  pcp.pode_avaliar(auth.uid()) or (created_by = auth.uid() and status = 'aguardando_lider'))
  with check (pcp.pode_avaliar(auth.uid()) or (created_by = auth.uid() and status = 'aguardando_lider'));
drop policy if exists "cap solucoes apaga" on pcp.solucoes;
create policy "cap solucoes apaga" on pcp.solucoes for delete to authenticated using (pcp.is_pcp(auth.uid()));

grant select, insert, update, delete on pcp.quadro_setores, pcp.quadro_postos, pcp.treinamentos, pcp.solucoes to authenticated;
grant select, update on pcp.capacitacao_config to authenticated;
grant select, insert, delete on pcp.operador_notas to authenticated;
grant select on pcp.v_notas_atuais to authenticated;
grant all on pcp.quadro_setores, pcp.quadro_postos, pcp.capacitacao_config, pcp.operador_notas,
  pcp.treinamentos, pcp.solucoes, pcp.v_notas_atuais to service_role;

-- ---------- storage: fotos e vídeos do "Como resolver" (privado) ----------
insert into storage.buckets (id, name, public) values ('pcp-solucoes', 'pcp-solucoes', false)
on conflict (id) do nothing;

drop policy if exists "pcp solucoes midia leitura" on storage.objects;
create policy "pcp solucoes midia leitura" on storage.objects for select to authenticated
  using (bucket_id = 'pcp-solucoes' and pcp.has_access(auth.uid()));
drop policy if exists "pcp solucoes midia envio" on storage.objects;
create policy "pcp solucoes midia envio" on storage.objects for insert to authenticated
  with check (bucket_id = 'pcp-solucoes' and pcp.has_access(auth.uid()));
drop policy if exists "pcp solucoes midia apaga" on storage.objects;
create policy "pcp solucoes midia apaga" on storage.objects for delete to authenticated
  using (bucket_id = 'pcp-solucoes' and pcp.pode_avaliar(auth.uid()));

-- ============================================================
-- 8) Relatório da cronoanálise por experiência
--    Só medições com operador. Tempo por peça: na Folha = 3600 / peças por hora (com fadiga);
--    nas planilhas antigas = tempo_seg. Nível calculado na DATA da medição.
-- ============================================================
create or replace function pcp.relatorio_experiencia(
  p_ini date default null, p_fim date default null,
  p_equipamentos text[] default null, p_setor text default null,
  p_codigo text default null, p_matricula text default null)
returns table (
  codigo text, descricao text, operacao text, equipamento text, setor text,
  matricula text, operador text, vinculo text, setor_id uuid, meses int, nivel text,
  n bigint, media_seg numeric, desvio_seg numeric, min_seg numeric, max_seg numeric,
  primeira date, ultima date)
language sql stable security invoker set search_path = pcp, public as $$
  with cfg as (select * from pcp.capacitacao_config where id = 1),
  base as (
    select c.*, split_part(c.operador, ' — ', 1) as mat,
      case when c.origem = 'Folha Apontamento' and c.pecas_hora > 0 then 3600.0 / c.pecas_hora
           else c.tempo_seg end as t
    from pcp.cronoanalises c
    where c.operador is not null
      and (p_ini is null or c.data >= p_ini)
      and (p_fim is null or c.data <= p_fim)
      and (p_equipamentos is null or c.equipamento = any(p_equipamentos))
      and (p_setor is null or c.setor = p_setor)
      and (p_codigo is null or upper(trim(c.codigo)) = upper(trim(p_codigo)))
      and (p_matricula is null or split_part(c.operador, ' — ', 1) = p_matricula)
  ),
  j as (
    select b.*, o.nome as op_nome, o.vinculo as op_vinculo, o.setor_id as op_setor,
      case
        when o.vinculo in ('Free lance','Chapa') then
          case when o.dias_trabalhados is null then null
               else floor(o.dias_trabalhados::numeric / (select dias_por_mes from cfg))::int end
        when o.admissao is null or b.data is null then null
        else ((extract(year from age(b.data, o.admissao)) * 12) + extract(month from age(b.data, o.admissao)))::int
      end as m
    from base b
    left join pcp.operadores o on o.matricula = b.mat
    where b.t > 0
  )
  select upper(trim(j.codigo)), max(j.descricao), j.operacao, j.equipamento, max(j.setor),
    j.mat, coalesce(max(j.op_nome), max(j.operador)), max(j.op_vinculo), (array_agg(j.op_setor))[1], j.m,
    case
      when j.m is null then 'Falta admissão'
      when j.m >= (select meses_master from cfg) then 'Master'
      when j.m >= (select meses_senior from cfg) then 'Sênior'
      when j.m >= (select meses_experiente from cfg) then 'Experiente'
      when j.m >= (select meses_desenvolvimento from cfg) then 'Em desenvolvimento'
      when j.m < 0 then 'Falta admissão'
      else 'Novato' end,
    count(*), round(avg(j.t)::numeric, 2), round(coalesce(stddev_samp(j.t), 0)::numeric, 2),
    round(min(j.t)::numeric, 2), round(max(j.t)::numeric, 2), min(j.data), max(j.data)
  from j
  group by upper(trim(j.codigo)), j.operacao, j.equipamento, j.mat, j.m
$$;
revoke all on function pcp.relatorio_experiencia(date, date, text[], text, text, text) from public, anon;
grant execute on function pcp.relatorio_experiencia(date, date, text[], text, text, text) to authenticated, service_role;

-- ============================================================
-- DADOS INICIAIS
-- ============================================================

-- ---------- setores ----------
insert into pcp.quadro_setores (nome, setor_codigo, tipo, pessoas_min, centro_custo, ordem, observacao) values
  ('Metalurgia', '210', 'producao', 9, '25100', 1, null),
  ('Solda', '212', 'producao', 20, '25120', 2, 'Feristas e afastados pelo INSS ainda não entraram nas 20 (estimativa de +2).'),
  ('Inspeção', '213', 'producao', 6, '25130', 3, 'Confirmar: a planta mostra Desempeno 1 a 8 e uma mesa de inspeção.'),
  ('Tratamento', '214', 'producao', 3, '25140', 4, null),
  ('Pintura', '215', 'producao', 6, '25150', 5, null),
  ('Montagem', '217', 'producao', 40, '25170', 6, 'Teto 40. Cronoanálise CJA-06: 36 necessárias.'),
  ('Marcenaria', '216', 'producao', 12, '25160', 7, 'Confirmar: 12 pela divisão por máquina x 8 a 10 da estimativa anterior.'),
  ('Liderança de produção', null, 'apoio', null, null, 20, null),
  ('Expedição e logística', null, 'apoio', null, null, 21, null),
  ('Almoxarifado', null, 'apoio', null, null, 22, null),
  ('Manutenção', null, 'apoio', null, null, 23, null),
  ('PCP e engenharia', null, 'apoio', null, null, 24, null),
  ('Administrativo e apoio', null, 'apoio', null, null, 25, null)
on conflict (nome) do nothing;

-- ---------- postos ----------
with p(setor, ordem, codigo, nome, linha, funcao, pessoas, unidade, cc, maquina, obs) as (values
  ('Metalurgia', 1, '100', 'OMP', null, 'Operador', 1, 'pessoa', '25100', 'OMP (MAQUINA DE CORTE A DISCO DE SERRA)', 'Aparece só na legenda da planta.'),
  ('Metalurgia', 2, '151', 'Laser K6151', null, 'Operador', 1, 'pessoa', '25100', 'LASER K6 151', null),
  ('Metalurgia', 3, '152', 'Laser K6152', null, 'Operador', 1, 'pessoa', '25100', 'LASER K6 152', null),
  ('Metalurgia', 4, '150', 'Laser Viterbo', null, 'Operador', 1, 'pessoa', '25100', 'LASER VITERBO', null),
  ('Metalurgia', 5, '156', 'Dobradeira BLM', null, 'Operador', 1, 'pessoa', '25000', 'DOBRADEIRA BLM', null),
  ('Metalurgia', 6, '133', 'Dobradeira EMT', null, 'Operador', 1, 'pessoa', '25100', 'DOBRADEIRA MANUAL EMT', null),
  ('Metalurgia', 7, '102', 'Dobradeira robótica EMT', null, 'Operador', 1, 'pessoa', '25240', 'CELULA DE ROBOTICA EMT', 'Confirmar: a planta mostra "Célula robótica".'),
  ('Metalurgia', 8, '101', 'Furadeira de bancada EMT', null, 'Operador', 1, 'pessoa', '25100', 'FURADEIRA MANUAL EMT', null),
  ('Metalurgia', 9, 'P0003', 'Ponte / pórtico das máquinas de corte', null, 'Operador', 1, 'pessoa', '25100', 'PONTE ROLANTE', 'Sem identificação na planta.'),
  ('Solda', 1, '113', 'Box de solda 1', null, '1 soldador + 1 ajudante', 2, 'pessoa', '25120', '1 MAQUINA DE SOLDA Nº1', null),
  ('Solda', 2, '114', 'Box de solda 2', null, '1 soldador + 1 ajudante', 2, 'pessoa', '25120', '2 MAQUINA DE SOLDA Nº2', null),
  ('Solda', 3, '115', 'Box de solda 3', null, '1 soldador + 1 ajudante', 2, 'pessoa', '25120', '3 MAQUINA DE SOLDA Nº3', null),
  ('Solda', 4, '162', 'Box de solda 4', null, '1 soldador + 1 ajudante', 2, 'pessoa', '25120', '4 MAQUINA DE SOLDA Nº4', null),
  ('Solda', 5, '163', 'Box de solda 5', null, '1 soldador + 1 ajudante', 2, 'pessoa', '25120', '5 MAQUINA DE SOLDA Nº5', null),
  ('Solda', 6, '164', 'Box de solda 6', null, '1 soldador + 1 ajudante', 2, 'pessoa', '25120', '6 MAQUINA DE SOLDA Nº6', null),
  ('Solda', 7, '165', 'Box de solda 7', null, '1 soldador + 1 ajudante', 2, 'pessoa', '25120', '7 MAQUINA DE SOLDA Nº7', null),
  ('Solda', 8, '153', 'Robô 1', null, 'Operador de robô', 2, 'pessoa', '25120', 'ROBÔ SOLDA Nº1', null),
  ('Solda', 9, '154', 'Robô 2', null, 'Operador de robô', 2, 'pessoa', '25120', 'ROBÔ SOLDA Nº2', null),
  ('Solda', 10, '155', 'Robô 3', null, 'Operador de robô', 2, 'pessoa', '25120', 'ROBÔ SOLDA Nº3', null),
  ('Inspeção', 1, 'INSP-1', 'Box de inspeção 1', null, 'Inspetor', 1, 'pessoa', '25130', 'INSPEÇÃO BOX 1', null),
  ('Inspeção', 2, 'INSP-2', 'Box de inspeção 2', null, 'Inspetor', 1, 'pessoa', '25130', 'INSPEÇÃO BOX 2', null),
  ('Inspeção', 3, 'INSP-3', 'Box de inspeção 3', null, 'Inspetor', 1, 'pessoa', '25130', 'INSPEÇÃO BOX 3', null),
  ('Inspeção', 4, 'INSP-4', 'Box de inspeção 4', null, 'Inspetor', 1, 'pessoa', '25130', 'INSPEÇÃO BOX 4', null),
  ('Inspeção', 5, 'INSP-5', 'Box de inspeção 5', null, 'Inspetor', 1, 'pessoa', '25130', 'INSPEÇÃO BOX 5', null),
  ('Inspeção', 6, 'INSP-6', 'Box de inspeção 6', null, 'Inspetor', 1, 'pessoa', '25130', 'INSPEÇÃO BOX 6', null),
  ('Tratamento', 1, '120', 'Linha de tratamento', null, 'Operador de tratamento', 3, 'pessoa', '25140', 'TRATAMENTO', 'Tratamento por aspersão.'),
  ('Pintura', 1, '123-A', 'Acondicionando peças (gancheira / entrada)', null, 'Apoio', 2, 'pessoa', '25150', 'PINTURA', null),
  ('Pintura', 2, '123-B', 'Pintando nas cabines', null, 'Pintor', 2, 'pessoa', '25150', 'PINTURA', null),
  ('Pintura', 3, '123-C', 'Retirando material pintado', null, 'Apoio', 2, 'pessoa', '25150', 'PINTURA', null),
  ('Montagem', 1, 'M1', 'M1', 'Mesa', 'Tampografia azul FDE + QR code', 1, 'pessoa', '25170', 'MONTAGEM FINAL', null),
  ('Montagem', 2, 'M2', 'M2', 'Mesa', 'Montagem sapata / ponteira frontal', 1, 'pessoa', '25170', 'MONTAGEM FINAL', null),
  ('Montagem', 3, 'M3', 'M3', 'Mesa', 'Ponteira maior', 1, 'pessoa', '25170', 'MONTAGEM FINAL', null),
  ('Montagem', 4, 'M4', 'M4', 'Mesa', 'Ponteira menor', 1, 'pessoa', '25170', 'MONTAGEM FINAL', null),
  ('Montagem', 5, 'M5', 'M5', 'Mesa', 'Furar região dos pés para rebitar', 1, 'pessoa', '25170', 'MONTAGEM FINAL', null),
  ('Montagem', 6, 'M6', 'M6', 'Mesa', 'Rebitar ponteiras na região dos pés', 1, 'pessoa', '25170', 'MONTAGEM FINAL', null),
  ('Montagem', 7, 'M7', 'M7', 'Mesa', 'Montagem de tampos (método novo)', 4, 'pessoa', '25170', 'MONTAGEM FINAL', null),
  ('Montagem', 8, 'M8', 'M8', 'Mesa', 'Porta-livros (em duplas)', 4, 'dupla', '25170', 'MONTAGEM FINAL', null),
  ('Montagem', 9, 'M8P', 'M8P', 'Mesa', 'Corte papelão 180×450 (pé da mesa)', 1, 'pessoa', '25170', 'MONTAGEM FINAL', null),
  ('Montagem', 10, 'C1', 'C1', 'Cadeira', 'Bater bucha e pinos', 2, 'pessoa', '25170', 'MONTAGEM FINAL', null),
  ('Montagem', 11, 'C2', 'C2', 'Cadeira', 'Montagem do encosto (+ retirada do plástico)', 2, 'pessoa', '25170', 'MONTAGEM FINAL', null),
  ('Montagem', 12, 'C3', 'C3', 'Cadeira', 'Montagem do assento (8 rebites)', 3, 'pessoa', '25170', 'MONTAGEM FINAL', null),
  ('Montagem', 13, 'C4', 'C4', 'Cadeira', 'Embalagem da cadeira (4 plásticos nos pés)', 2, 'pessoa', '25170', 'MONTAGEM FINAL', null),
  ('Montagem', 14, 'C5', 'C5', 'Cadeira', 'Amarrar fitilho no papelão (em validação)', 1, 'pessoa', '25170', 'MONTAGEM FINAL', null),
  ('Montagem', 15, 'EMB', 'EMB', 'Embaladeira', 'Operadora da embaladeira', 1, 'pessoa', '25170', 'EMBALADEIRA', null),
  ('Montagem', 16, 'EMB-E', 'EMB-E', 'Embaladeira', 'Entrada na embaladeira (dupla)', 2, 'dupla', '25170', 'EMBALADEIRA', null),
  ('Montagem', 17, 'EMB-M', 'EMB-M', 'Embaladeira', 'Movimentar mesas até a entrada', 2, 'pessoa', '25170', 'EMBALADEIRA', 'Ainda não medido.'),
  ('Montagem', 18, 'EMB-S', 'EMB-S', 'Embaladeira', 'Saída: retirar pacote até o baú do caminhão', 1, 'pessoa', '25170', 'EMBALADEIRA', null),
  ('Montagem', 19, 'EMB-P', 'EMB-P', 'Embaladeira', 'Corte papelão costurado 60×450 (perna da cadeira)', 3, 'pessoa', '25170', 'EMBALADEIRA', null),
  ('Montagem', 20, 'EMB-C', 'EMB-C', 'Embaladeira', 'Chapas dentro do caminhão', 2, 'pessoa', '25170', 'EMBALADEIRA', 'Ainda não medido.'),
  ('Marcenaria', 1, '107', 'Mesa de cola (colando tampos)', null, 'Operador / marceneiro', 4, 'pessoa', '25160', null, null),
  ('Marcenaria', 2, '128', 'Homag seccionadora (corte)', null, 'Operador / marceneiro', 2, 'pessoa', '25160', 'SEQCIONADORA HOMAG', null),
  ('Marcenaria', 3, '111', 'Central de usinagem Biesse', null, 'Operador CNC', 2, 'pessoa', '25160', 'BIESSE', null),
  ('Marcenaria', 4, '158', 'Coladeira de borda / fresa Vitap', null, 'Operador / marceneiro', 2, 'pessoa', '25160', 'VITAP', 'Conferir a posição na planta.'),
  ('Marcenaria', 5, '110', 'Coladeira de borda Homag', null, 'Operador / marceneiro', 2, 'pessoa', '25160', 'HOMAG RETA', 'Conferir a posição na planta.')
)
insert into pcp.quadro_postos (setor_id, ordem, codigo, nome, linha, funcao, pessoas, unidade, centro_custo, recurso_id, observacao)
select s.id, p.ordem, p.codigo, p.nome, p.linha, p.funcao, p.pessoas, p.unidade, p.cc,
  (select r.id from pcp.recursos r where upper(r.nome_maquina) = upper(p.maquina) order by r.ativo desc limit 1),
  p.obs
from p join pcp.quadro_setores s on s.nome = p.setor
on conflict (setor_id, nome) do nothing;

-- ---------- operadores: vínculo, setor e admissão ----------
create temp table if not exists _adm_manual (matricula text, rh_id bigint);
create temp table if not exists _seed_setor (matricula text, setor text, confirmar boolean);
create temp table if not exists _seed_fl (matricula text, tipo text, setor text, atividade text);
truncate _adm_manual, _seed_setor, _seed_fl;

-- pares conferidos à mão (nome abreviado no PCP x nome completo no RH)
insert into _adm_manual(matricula, rh_id) values
  ('1025', 93),
  ('1055', 145),
  ('1057', 149),
  ('1073', 173),
  ('1075', 176),
  ('1169', 157),
  ('1199', 62),
  ('1230', 147),
  ('1243', 121),
  ('1248', 123),
  ('1279', 91),
  ('1294', 99),
  ('1307', 56),
  ('1346', 80),
  ('1355', 101),
  ('1373', 84),
  ('1374', 57),
  ('1399', 102),
  ('1406', 83),
  ('1409', 141),
  ('1412', 111),
  ('1418', 188),
  ('1423', 196);

-- setor principal (planilha do Goubiah, 22/12)
insert into _seed_setor(matricula, setor, confirmar) values
  ('1003', 'Metalurgia', true),
  ('1014', 'Metalurgia', true),
  ('1025', 'Metalurgia', true),
  ('1028', 'Metalurgia', true),
  ('1033', 'Metalurgia', true),
  ('1041', 'Metalurgia', true),
  ('1042', 'Metalurgia', true),
  ('1046', 'Metalurgia', true),
  ('1050', 'Metalurgia', true),
  ('1052', 'Metalurgia', true),
  ('1055', 'Metalurgia', true),
  ('1056', 'Metalurgia', true),
  ('1057', 'Metalurgia', true),
  ('1075', 'Metalurgia', true),
  ('1080', 'Metalurgia', true),
  ('1110', 'Metalurgia', false),
  ('1169', 'Metalurgia', true),
  ('1248', 'Metalurgia', true),
  ('1297', 'Metalurgia', true),
  ('1355', 'Metalurgia', true),
  ('1356', 'Metalurgia', true),
  ('1432', 'Metalurgia', true),
  ('1434', 'Metalurgia', true),
  ('1457', 'Metalurgia', true),
  ('1026', 'Solda', false),
  ('1065', 'Solda', false),
  ('1121', 'Solda', false),
  ('1128', 'Solda', false),
  ('1185', 'Solda', false),
  ('1189', 'Solda', false),
  ('1205', 'Solda', false),
  ('1235', 'Solda', false),
  ('1293', 'Solda', false),
  ('1321', 'Solda', false),
  ('1343', 'Solda', false),
  ('1386', 'Solda', false),
  ('1399', 'Solda', false),
  ('1411', 'Solda', false),
  ('1418', 'Solda', false),
  ('1422', 'Solda', false),
  ('1439', 'Solda', false),
  ('1440', 'Solda', false),
  ('1445', 'Solda', false),
  ('1450', 'Solda', false),
  ('1452', 'Solda', false),
  ('1453', 'Solda', false),
  ('X1', 'Solda', false),
  ('1390', 'Inspeção', false),
  ('1005', 'Tratamento', false),
  ('1369', 'Tratamento', false),
  ('1329', 'Pintura', false),
  ('1331', 'Pintura', false),
  ('1039', 'Montagem', true),
  ('1047', 'Montagem', true),
  ('1097', 'Montagem', true),
  ('1098', 'Montagem', true),
  ('1197', 'Montagem', true),
  ('1199', 'Montagem', true),
  ('1202', 'Montagem', true),
  ('1212', 'Montagem', true),
  ('1230', 'Montagem', true),
  ('1241', 'Montagem', true),
  ('1254', 'Montagem', true),
  ('1282', 'Montagem', true),
  ('1299', 'Montagem', true),
  ('1307', 'Montagem', true),
  ('1319', 'Montagem', true),
  ('1323', 'Montagem', true),
  ('1334', 'Montagem', true),
  ('1342', 'Montagem', true),
  ('1346', 'Montagem', true),
  ('1347', 'Montagem', true),
  ('1371', 'Montagem', true),
  ('1374', 'Montagem', true),
  ('1375', 'Montagem', true),
  ('1384', 'Montagem', true),
  ('1387', 'Montagem', true),
  ('1395', 'Montagem', true),
  ('1407', 'Montagem', true),
  ('1416', 'Montagem', true),
  ('1419', 'Montagem', true),
  ('1423', 'Montagem', true),
  ('1425', 'Montagem', true),
  ('1426', 'Montagem', true),
  ('1429', 'Montagem', true),
  ('1442', 'Montagem', true),
  ('1443', 'Montagem', true),
  ('1449', 'Montagem', true),
  ('1455', 'Montagem', true),
  ('1458', 'Montagem', true),
  ('69', 'Montagem', true),
  ('109', 'Montagem', true),
  ('1409', 'Marcenaria', false),
  ('1053', 'Liderança de produção', true),
  ('1063', 'Liderança de produção', true),
  ('1072', 'Liderança de produção', true),
  ('1109', 'Liderança de produção', true),
  ('1365', 'Liderança de produção', true),
  ('1370', 'Liderança de produção', false),
  ('1421', 'Liderança de produção', true),
  ('1019', 'Expedição e logística', false),
  ('1022', 'Expedição e logística', false),
  ('1279', 'Expedição e logística', false),
  ('1311', 'Expedição e logística', false),
  ('1435', 'Expedição e logística', true),
  ('1029', 'Almoxarifado', false),
  ('1043', 'Almoxarifado', false),
  ('1389', 'Almoxarifado', false),
  ('1134', 'Manutenção', false),
  ('1368', 'Manutenção', true),
  ('1412', 'Manutenção', false),
  ('1008', 'PCP e engenharia', false),
  ('1015', 'PCP e engenharia', false),
  ('1048', 'PCP e engenharia', false),
  ('1073', 'PCP e engenharia', false),
  ('1294', 'PCP e engenharia', false),
  ('1382', 'PCP e engenharia', false),
  ('1007', 'Administrativo e apoio', false),
  ('1066', 'Administrativo e apoio', false),
  ('1078', 'Administrativo e apoio', false),
  ('1114', 'Administrativo e apoio', false),
  ('1118', 'Administrativo e apoio', false),
  ('1119', 'Administrativo e apoio', false),
  ('1243', 'Administrativo e apoio', false),
  ('1341', 'Administrativo e apoio', false),
  ('1373', 'Administrativo e apoio', false),
  ('1392', 'Administrativo e apoio', false),
  ('1401', 'Administrativo e apoio', false),
  ('1406', 'Administrativo e apoio', false);

-- free lances e chapas
insert into _seed_fl(matricula, tipo, setor, atividade) values
  ('FL000001', 'Free lance', 'Montagem', null),
  ('FL000002', 'Free lance', 'Montagem', null),
  ('FL000003', 'Chapa', 'Expedição e logística', null),
  ('FL000004', 'Chapa', 'Expedição e logística', null),
  ('FL000006', 'Chapa', 'Montagem', null),
  ('FL000007', 'Chapa', null, null),
  ('FL000008', 'Chapa', null, null),
  ('FL000009', 'Free lance', null, null);

-- vínculo: códigos FL são free lance / chapa; consultor externo é terceiro
update pcp.operadores o set vinculo = case when f.tipo = 'Chapa' then 'Chapa' else 'Free lance' end,
  atividade = coalesce(o.atividade, f.atividade),
  setor_id = coalesce(o.setor_id, (select id from pcp.quadro_setores where nome = f.setor))
from _seed_fl f where o.matricula = f.matricula;
update pcp.operadores set vinculo = 'Free lance'
 where matricula like 'FL%' and vinculo = 'CLT';
update pcp.operadores set vinculo = 'Terceiro' where matricula = '5000' and vinculo = 'CLT';

-- setor principal (só preenche se ainda está vazio)
update pcp.operadores o set setor_id = s.id, setor_confirmar = x.confirmar
from _seed_setor x join pcp.quadro_setores s on s.nome = x.setor
where o.matricula = x.matricula and o.setor_id is null;

-- admissão do painel RH (só a data; só preenche se ainda está vazia)
-- a) nome igual (ou o nome do PCP é o começo do nome do RH, porque o PDF corta nomes longos)
with o as (
  select id, upper(regexp_replace(trim(nome), '\s+', ' ', 'g')) n from pcp.operadores where admissao is null),
r as (
  select upper(regexp_replace(trim(nome), '\s+', ' ', 'g')) n, admissao, ativo from rh.colaboradores where admissao is not null),
m as (
  select distinct on (o.id) o.id, r.admissao
  from o join r on r.n like o.n || '%'
  where (select count(distinct r2.n) from r r2 where r2.n like o.n || '%') = 1
  order by o.id, r.ativo desc, r.admissao desc)
update pcp.operadores p set admissao = m.admissao, admissao_origem = 'rh'
from m where p.id = m.id;

-- b) nomes abreviados conferidos à mão
update pcp.operadores p set admissao = r.admissao, admissao_origem = 'rh'
from _adm_manual a join rh.colaboradores r on r.id = a.rh_id
where p.matricula = a.matricula and p.admissao is null;

drop table if exists _adm_manual, _seed_setor, _seed_fl;

-- conferência rápida (resultado aparece no SQL Editor)
select
  (select count(*) from pcp.quadro_setores) as setores,
  (select count(*) from pcp.quadro_postos) as postos,
  (select count(*) from pcp.operadores where ativo and setor_id is not null) as ativos_com_setor,
  (select count(*) from pcp.operadores where ativo and admissao is not null) as ativos_com_admissao,
  (select count(*) from pcp.operadores where ativo and vinculo in ('Free lance','Chapa')) as free_lance_chapa;

-- ============================================================
-- REVERSÃO (rodar só se precisar desfazer)
-- ============================================================
-- drop function if exists pcp.relatorio_experiencia(date, date, text[], text, text, text);
-- drop policy if exists "pcp solucoes midia leitura" on storage.objects;
-- drop policy if exists "pcp solucoes midia envio" on storage.objects;
-- drop policy if exists "pcp solucoes midia apaga" on storage.objects;
-- delete from storage.buckets where id = 'pcp-solucoes';   -- só se estiver vazio
-- drop table if exists pcp.solucoes, pcp.treinamentos, pcp.operador_notas, pcp.capacitacao_config cascade;
-- drop view if exists pcp.v_notas_atuais;
-- alter table pcp.operadores
--   drop column if exists vinculo, drop column if exists setor_id, drop column if exists setores_secundarios,
--   drop column if exists posto_principal_id, drop column if exists postos_secundarios,
--   drop column if exists admissao, drop column if exists admissao_origem, drop column if exists inicio_funcao,
--   drop column if exists lider_id, drop column if exists turno, drop column if exists atividade,
--   drop column if exists primeiro_dia, drop column if exists dias_trabalhados,
--   drop column if exists setor_confirmar, drop column if exists observacao_cap, drop column if exists updated_cap_at;
-- drop table if exists pcp.quadro_postos, pcp.quadro_setores cascade;
-- drop function if exists pcp.trein_limite(), pcp.solucoes_regra(), pcp.cap_touch_updated(),
--   pcp.pode_avaliar(uuid), pcp.is_admin_pcp(uuid);
