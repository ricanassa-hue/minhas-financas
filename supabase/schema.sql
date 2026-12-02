-- Finanças Pessoais — esquema do banco (Supabase / Postgres)
-- Rode este arquivo inteiro uma vez no SQL Editor do Supabase.
-- Cada tabela guarda só os dados do usuário logado (Row Level Security).

create table if not exists public.accounts (
  user_id    uuid not null default auth.uid() references auth.users (id) on delete cascade,
  id         text not null,
  name       text not null,
  short      text,
  kind       text not null default 'Conta corrente',   -- Conta corrente | Poupança | Dinheiro | Investimentos
  bank       text,                                      -- chave da logo: nubank, xp, inter, sofisa, c6
  balance    numeric(14,2) not null default 0,
  color      text,
  created_at timestamptz not null default now(),
  primary key (user_id, id)
);

create table if not exists public.cards (
  user_id      uuid not null default auth.uid() references auth.users (id) on delete cascade,
  id           text not null,
  name         text not null,
  short        text,
  bank         text,
  color        text,
  credit_limit numeric(14,2) not null default 0,
  close_day    int not null check (close_day between 1 and 31),
  due_day      int not null check (due_day between 1 and 31),
  remind_days  int not null default 3,                  -- -1 = lembrete desligado
  created_at   timestamptz not null default now(),
  primary key (user_id, id)
);

create table if not exists public.categories (
  user_id    uuid not null default auth.uid() references auth.users (id) on delete cascade,
  id         text not null,
  name       text not null,
  type       text not null check (type in ('expense', 'income', 'invest')),
  icon       text,
  color      text,
  budget     numeric(14,2) not null default 0,
  created_at timestamptz not null default now(),
  primary key (user_id, id)
);

create table if not exists public.transactions (
  user_id       uuid not null default auth.uid() references auth.users (id) on delete cascade,
  id            text not null,
  type          text not null check (type in ('expense', 'income', 'invest', 'transfer', 'billpay')),
  category_id   text,
  account_id    text,          -- conta ou cartão de origem (null = fatura paga por fora)
  to_id         text,          -- destino: conta (transferência/investimento) ou cartão (pagamento de fatura)
  amount        numeric(14,2) not null check (amount > 0),
  description   text,
  date          date not null,
  bill_key      int,           -- pagamento de fatura: ano*12 + mês da fatura paga
  parcel_group  text,          -- compras parceladas: mesmo grupo para todas as parcelas
  parcel_index  int,
  parcel_total  int,
  created_at    timestamptz not null default now(),
  primary key (user_id, id)
);

create index if not exists transactions_user_date on public.transactions (user_id, date);

alter table public.accounts     enable row level security;
alter table public.cards        enable row level security;
alter table public.categories   enable row level security;
alter table public.transactions enable row level security;

do $$
declare t text;
begin
  foreach t in array array['accounts', 'cards', 'categories', 'transactions'] loop
    execute format('drop policy if exists "own rows" on public.%I', t);
    execute format('create policy "own rows" on public.%I for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid())', t);
  end loop;
end $$;

-- Projetos novos do Supabase não liberam as tabelas para a API automaticamente:
-- o usuário logado precisa destas permissões (o RLS acima continua filtrando as linhas).
grant usage on schema public to authenticated;
grant select, insert, update, delete on public.accounts, public.cards, public.categories, public.transactions to authenticated;
