-- LeaseLedger schema (all objects prefixed ll_ so they never collide with other apps in the same project). Run in Supabase Dashboard > SQL Editor (or `supabase db push`).
create extension if not exists "pgcrypto";

-- ───────── profiles ─────────
create table if not exists public.ll_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  full_name text,
  company text,
  plan text not null default 'trial' check (plan in ('trial','starter','professional','business')),
  plan_status text not null default 'active',
  stripe_customer_id text,
  created_at timestamptz not null default now()
);
alter table public.ll_profiles enable row level security;
drop policy if exists "profiles_select_own" on public.ll_profiles;
create policy "profiles_select_own" on public.ll_profiles for select using (auth.uid() = id);
drop policy if exists "profiles_update_own" on public.ll_profiles;
create policy "profiles_update_own" on public.ll_profiles for update using (auth.uid() = id) with check (auth.uid() = id);
-- Users may only edit their name/company. Plan changes happen server-side (service role) after verified payment.
revoke update on public.ll_profiles from authenticated, anon;
grant update (full_name, company) on public.ll_profiles to authenticated;

create or replace function public.ll_handle_new_user() returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.ll_profiles (id, email, full_name)
  values (new.id, new.email, coalesce(new.raw_user_meta_data->>'full_name', ''))
  on conflict (id) do nothing;
  return new;
end $$;
drop trigger if exists ll_on_auth_user_created on auth.users;
create trigger ll_on_auth_user_created after insert on auth.users for each row execute function public.ll_handle_new_user();

-- ───────── leads (public forms: insert-only) ─────────
create table if not exists public.ll_leads (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('demo','contact')),
  name text not null, email text not null, company text, size text, message text,
  created_at timestamptz not null default now()
);
alter table public.ll_leads enable row level security;
drop policy if exists "leads_insert_anyone" on public.ll_leads;
create policy "leads_insert_anyone" on public.ll_leads for insert to anon, authenticated with check (true);
-- no select policy: only the service role / dashboard can read leads.

-- ───────── leases ─────────
create table if not exists public.ll_leases (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  name text not null,
  lessor text,
  asset_class text not null default 'Real estate',
  standard text not null default 'asc842' check (standard in ('asc842','ifrs16')),
  classification text not null default 'operating' check (classification in ('operating','finance')),
  commencement_date date not null,
  term_months int not null check (term_months between 1 and 600),
  payment_amount numeric(18,2) not null check (payment_amount >= 0),
  payment_frequency text not null default 'monthly' check (payment_frequency in ('monthly','quarterly','annual')),
  payment_timing text not null default 'advance' check (payment_timing in ('advance','arrears')),
  escalation_pct numeric(8,4) not null default 0,
  escalation_every_months int not null default 12 check (escalation_every_months > 0),
  discount_rate numeric(8,4) not null check (discount_rate >= 0),
  initial_direct_costs numeric(18,2) not null default 0,
  incentives numeric(18,2) not null default 0,
  prepaid numeric(18,2) not null default 0,
  currency text not null default 'USD',
  status text not null default 'active' check (status in ('active','terminated')),
  notes text,
  document_id uuid,
  extraction jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists ll_leases_user_idx on public.ll_leases(user_id);
alter table public.ll_leases enable row level security;
drop policy if exists "leases_all_own" on public.ll_leases;
create policy "leases_all_own" on public.ll_leases for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- ───────── documents ─────────
create table if not exists public.ll_documents (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  lease_id uuid references public.ll_leases(id) on delete set null,
  filename text not null, storage_path text not null, size_bytes bigint, mime_type text,
  status text not null default 'uploaded' check (status in ('uploaded','extracted','failed')),
  extraction jsonb, error text,
  created_at timestamptz not null default now()
);
alter table public.ll_documents enable row level security;
drop policy if exists "docs_all_own" on public.ll_documents;
create policy "docs_all_own" on public.ll_documents for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- ───────── journal entries (posted by the user from computed schedules) ─────────
create table if not exists public.ll_journal_entries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  lease_id uuid not null references public.ll_leases(id) on delete cascade,
  period_index int not null,            -- 0 = initial recognition, 1..n = periods
  entry_date date not null,
  memo text not null,
  lines jsonb not null,                 -- [{account, debit, credit}]
  status text not null default 'posted' check (status in ('draft','posted','void')),
  created_at timestamptz not null default now(),
  unique (lease_id, period_index)
);
alter table public.ll_journal_entries enable row level security;
drop policy if exists "je_all_own" on public.ll_journal_entries;
create policy "je_all_own" on public.ll_journal_entries for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- ───────── usage / credits ─────────
create table if not exists public.ll_usage_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  kind text not null check (kind in ('extract','assistant')),
  detail text,
  created_at timestamptz not null default now()
);
create index if not exists ll_usage_user_time on public.ll_usage_events(user_id, created_at);
alter table public.ll_usage_events enable row level security;
drop policy if exists "usage_select_own" on public.ll_usage_events;
create policy "usage_select_own" on public.ll_usage_events for select using (auth.uid() = user_id);
drop policy if exists "usage_insert_own" on public.ll_usage_events;
create policy "usage_insert_own" on public.ll_usage_events for insert with check (auth.uid() = user_id);

-- ───────── assistant chat ─────────
create table if not exists public.ll_chat_messages (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  role text not null check (role in ('user','assistant')),
  content text not null,
  created_at timestamptz not null default now()
);
alter table public.ll_chat_messages enable row level security;
drop policy if exists "chat_all_own" on public.ll_chat_messages;
create policy "chat_all_own" on public.ll_chat_messages for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- ───────── audit log ─────────
create table if not exists public.ll_audit_log (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  action text not null, entity text, entity_id text, detail jsonb,
  created_at timestamptz not null default now()
);
alter table public.ll_audit_log enable row level security;
drop policy if exists "audit_select_own" on public.ll_audit_log;
create policy "audit_select_own" on public.ll_audit_log for select using (auth.uid() = user_id);
drop policy if exists "audit_insert_own" on public.ll_audit_log;
create policy "audit_insert_own" on public.ll_audit_log for insert with check (auth.uid() = user_id);

-- ───────── payments (written only by the verified Stripe webhook / admin) ─────────
create table if not exists public.ll_payments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  stripe_session_id text unique,
  stripe_customer_id text,
  plan text, amount_total int, currency text, status text,
  source text not null default 'stripe',
  created_at timestamptz not null default now()
);
alter table public.ll_payments enable row level security;
drop policy if exists "payments_select_own" on public.ll_payments;
create policy "payments_select_own" on public.ll_payments for select using (auth.uid() = user_id);

-- ───────── storage: private bucket, one folder per user ─────────
insert into storage.buckets (id, name, public) values ('lease-documents', 'lease-documents', false) on conflict (id) do nothing;
drop policy if exists "ll_docs_storage_select" on storage.objects;
create policy "ll_docs_storage_select" on storage.objects for select using (bucket_id = 'lease-documents' and (storage.foldername(name))[1] = auth.uid()::text);
drop policy if exists "ll_docs_storage_insert" on storage.objects;
create policy "ll_docs_storage_insert" on storage.objects for insert with check (bucket_id = 'lease-documents' and (storage.foldername(name))[1] = auth.uid()::text);
drop policy if exists "ll_docs_storage_delete" on storage.objects;
create policy "ll_docs_storage_delete" on storage.objects for delete using (bucket_id = 'lease-documents' and (storage.foldername(name))[1] = auth.uid()::text);

-- ───────── explicit grants (this project does not auto-grant privileges on new tables) ─────────
grant usage on schema public to anon, authenticated, service_role;
grant select on public.ll_profiles to authenticated;
grant update (full_name, company) on public.ll_profiles to authenticated;
grant insert on public.ll_leads to anon, authenticated;
grant select, insert, update, delete on public.ll_leases, public.ll_documents, public.ll_journal_entries, public.ll_chat_messages to authenticated;
grant select, insert on public.ll_usage_events, public.ll_audit_log to authenticated;
grant select on public.ll_payments to authenticated;
grant all on public.ll_profiles, public.ll_leads, public.ll_leases, public.ll_documents, public.ll_journal_entries, public.ll_usage_events, public.ll_chat_messages, public.ll_audit_log, public.ll_payments to service_role;
