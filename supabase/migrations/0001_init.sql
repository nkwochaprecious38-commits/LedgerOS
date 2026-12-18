-- LedgerOS schema. Run once in the Supabase SQL editor (or `supabase db push`).
--
-- Everything lives in its own `ledgeros` schema so it can share a Supabase project with other apps
-- without touching their tables, functions, triggers or policies. Safe to re-run.
create schema if not exists ledgeros;
grant usage on schema ledgeros to anon, authenticated, service_role;

-- Expose the schema through the Data API (equivalent to Dashboard > Settings > API > Exposed schemas).
do $$ declare cur text;
begin
  select coalesce((select substring(c from '^pgrst\.db_schemas=(.*)$') from pg_roles r, unnest(r.rolconfig) c
                   where r.rolname = 'authenticator' and c like 'pgrst.db_schemas=%'), 'public,graphql_public') into cur;
  if position('ledgeros' in cur) = 0 then execute format('alter role authenticator set pgrst.db_schemas = %L', cur || ',ledgeros'); end if;
  perform pg_notify('pgrst', 'reload config'); perform pg_notify('pgrst', 'reload schema');
end $$;

-- ---------- Core tables ----------
create table if not exists ledgeros.leads (
  id uuid primary key default gen_random_uuid(), kind text not null, name text not null, email text not null,
  company text, size text, message text, created_at timestamptz not null default now());

create table if not exists ledgeros.profiles (
  id uuid primary key references auth.users(id) on delete cascade, full_name text, email text,
  current_org uuid, created_at timestamptz not null default now());

create table if not exists ledgeros.organizations (
  id uuid primary key default gen_random_uuid(), name text not null, base_currency text not null default 'USD',
  created_by uuid references auth.users(id), created_at timestamptz not null default now());

create table if not exists ledgeros.memberships (
  org_id uuid not null references ledgeros.organizations(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null default 'member' check (role in ('owner','admin','member')),
  created_at timestamptz not null default now(), primary key (org_id, user_id));

create table if not exists ledgeros.subscriptions (
  org_id uuid primary key references ledgeros.organizations(id) on delete cascade,
  plan text not null default 'trial' check (plan in ('trial','starter','growth','scale')),
  status text not null default 'trialing' check (status in ('trialing','active','past_due','canceled')),
  stripe_customer text, stripe_subscription text, stripe_session text, activated_by text,
  current_period_end timestamptz, updated_at timestamptz not null default now());

create table if not exists ledgeros.usage_events (
  id bigint generated always as identity primary key, org_id uuid not null references ledgeros.organizations(id) on delete cascade,
  user_id uuid references auth.users(id), kind text not null, units int not null default 1, created_at timestamptz not null default now());
create index if not exists usage_org_kind_idx on ledgeros.usage_events (org_id, kind, created_at);

create table if not exists ledgeros.notifications (
  id uuid primary key default gen_random_uuid(), org_id uuid not null references ledgeros.organizations(id) on delete cascade,
  title text not null, body text, read boolean not null default false, created_at timestamptz not null default now());

create table if not exists ledgeros.accounts (
  id uuid primary key default gen_random_uuid(), org_id uuid not null references ledgeros.organizations(id) on delete cascade,
  code text not null, name text not null, type text not null check (type in ('asset','liability','equity','revenue','expense')),
  is_active boolean not null default true, created_at timestamptz not null default now(), unique (org_id, code));

create table if not exists ledgeros.journal_entries (
  id uuid primary key default gen_random_uuid(), org_id uuid not null references ledgeros.organizations(id) on delete cascade,
  entry_date date not null default current_date, memo text, status text not null default 'draft' check (status in ('draft','posted','reversed')),
  source text not null default 'manual', source_id uuid, reverses_id uuid references ledgeros.journal_entries(id),
  created_by uuid references auth.users(id), created_at timestamptz not null default now(), posted_at timestamptz);
create index if not exists je_org_date_idx on ledgeros.journal_entries (org_id, entry_date);

create table if not exists ledgeros.journal_lines (
  id uuid primary key default gen_random_uuid(), entry_id uuid not null references ledgeros.journal_entries(id) on delete cascade,
  org_id uuid not null references ledgeros.organizations(id) on delete cascade, account_id uuid not null references ledgeros.accounts(id),
  debit numeric(14,2) not null default 0, credit numeric(14,2) not null default 0, description text,
  check (debit >= 0 and credit >= 0 and (debit = 0 or credit = 0)));
create index if not exists jl_entry_idx on ledgeros.journal_lines (entry_id);
create index if not exists jl_account_idx on ledgeros.journal_lines (account_id);

create table if not exists ledgeros.customers (
  id uuid primary key default gen_random_uuid(), org_id uuid not null references ledgeros.organizations(id) on delete cascade,
  name text not null, email text, terms_days int not null default 30, created_at timestamptz not null default now());
create table if not exists ledgeros.invoices (
  id uuid primary key default gen_random_uuid(), org_id uuid not null references ledgeros.organizations(id) on delete cascade,
  customer_id uuid not null references ledgeros.customers(id), number text not null, issue_date date not null default current_date,
  due_date date not null, amount numeric(14,2) not null check (amount > 0), status text not null default 'sent' check (status in ('sent','paid','void')),
  paid_date date, memo text, entry_id uuid references ledgeros.journal_entries(id), payment_entry_id uuid references ledgeros.journal_entries(id),
  created_at timestamptz not null default now(), unique (org_id, number));

create table if not exists ledgeros.vendors (
  id uuid primary key default gen_random_uuid(), org_id uuid not null references ledgeros.organizations(id) on delete cascade,
  name text not null, email text, terms_days int not null default 30, created_at timestamptz not null default now());
create table if not exists ledgeros.bills (
  id uuid primary key default gen_random_uuid(), org_id uuid not null references ledgeros.organizations(id) on delete cascade,
  vendor_id uuid not null references ledgeros.vendors(id), number text not null, bill_date date not null default current_date, due_date date not null,
  amount numeric(14,2) not null check (amount > 0), expense_account_id uuid not null references ledgeros.accounts(id),
  status text not null default 'draft' check (status in ('draft','approved','paid')), document_path text, memo text,
  entry_id uuid references ledgeros.journal_entries(id), payment_entry_id uuid references ledgeros.journal_entries(id),
  created_at timestamptz not null default now(), unique (org_id, number));

create table if not exists ledgeros.bank_accounts (
  id uuid primary key default gen_random_uuid(), org_id uuid not null references ledgeros.organizations(id) on delete cascade,
  name text not null, gl_account_id uuid not null references ledgeros.accounts(id), currency text not null default 'USD', created_at timestamptz not null default now());
create table if not exists ledgeros.bank_transactions (
  id uuid primary key default gen_random_uuid(), org_id uuid not null references ledgeros.organizations(id) on delete cascade,
  bank_account_id uuid not null references ledgeros.bank_accounts(id) on delete cascade, txn_date date not null, description text not null,
  amount numeric(14,2) not null, status text not null default 'unmatched' check (status in ('unmatched','matched')),
  matched_entry_id uuid references ledgeros.journal_entries(id), created_at timestamptz not null default now());

create table if not exists ledgeros.close_tasks (
  id uuid primary key default gen_random_uuid(), org_id uuid not null references ledgeros.organizations(id) on delete cascade,
  period text not null, title text not null, status text not null default 'todo' check (status in ('todo','review','done')), position int not null default 0);

create table if not exists ledgeros.documents (
  id uuid primary key default gen_random_uuid(), org_id uuid not null references ledgeros.organizations(id) on delete cascade,
  path text not null, name text not null, size bigint, mime text, linked_type text, linked_id uuid,
  created_by uuid references auth.users(id), created_at timestamptz not null default now());

create table if not exists ledgeros.integration_requests (
  id uuid primary key default gen_random_uuid(), org_id uuid not null references ledgeros.organizations(id) on delete cascade,
  user_id uuid references auth.users(id), slug text not null, created_at timestamptz not null default now(), unique (org_id, slug));

create table if not exists ledgeros.aura_messages (
  id uuid primary key default gen_random_uuid(), org_id uuid not null references ledgeros.organizations(id) on delete cascade,
  user_id uuid references auth.users(id), role text not null check (role in ('user','assistant')), content text not null,
  proposal jsonb, created_at timestamptz not null default now());

-- ---------- Helpers ----------
create or replace function ledgeros.is_member(p_org uuid) returns boolean
language sql stable security definer set search_path = ledgeros as
$$ select exists (select 1 from ledgeros.memberships m where m.org_id = p_org and m.user_id = auth.uid()) $$;

-- ---------- Ledger integrity ----------
create or replace function ledgeros.enforce_entry_integrity() returns trigger language plpgsql as $$
declare d numeric; c numeric; n int;
begin
  if tg_op = 'DELETE' then
    if old.status <> 'draft' then raise exception 'Posted entries cannot be deleted; reverse them instead'; end if;
    return old;
  end if;
  if tg_op = 'UPDATE' then
    if old.status in ('posted','reversed') and not (old.status = 'posted' and new.status = 'reversed') then
      raise exception 'Posted entries are immutable';
    end if;
    if new.status = 'posted' and old.status = 'draft' then
      select coalesce(sum(debit),0), coalesce(sum(credit),0), count(*) into d, c, n from ledgeros.journal_lines where entry_id = new.id;
      if n < 2 then raise exception 'An entry needs at least two lines'; end if;
      if d <> c then raise exception 'Entry is unbalanced: debits % <> credits %', d, c; end if;
      if d = 0 then raise exception 'Entry total cannot be zero'; end if;
      new.posted_at := now();
    end if;
  elsif tg_op = 'INSERT' and new.status <> 'draft' then
    raise exception 'Create entries as drafts, then post them';
  end if;
  return new;
end $$;
drop trigger if exists je_integrity on ledgeros.journal_entries;
create trigger je_integrity before insert or update or delete on ledgeros.journal_entries for each row execute function ledgeros.enforce_entry_integrity();

create or replace function ledgeros.lock_posted_lines() returns trigger language plpgsql as $$
declare st text; eid uuid;
begin
  eid := case when tg_op = 'DELETE' then old.entry_id else new.entry_id end;
  select status into st from ledgeros.journal_entries where id = eid;
  if st in ('posted','reversed') then raise exception 'Lines of a posted entry cannot be changed'; end if;
  return case when tg_op = 'DELETE' then old else new end;
end $$;
drop trigger if exists jl_lock on ledgeros.journal_lines;
create trigger jl_lock before insert or update or delete on ledgeros.journal_lines for each row execute function ledgeros.lock_posted_lines();

-- ---------- RPCs (security invoker: RLS applies) ----------
create or replace function ledgeros.account_id(p_org uuid, p_code text) returns uuid language sql stable as
$$ select id from ledgeros.accounts where org_id = p_org and code = p_code $$;

-- p_lines: [{"account_id": "...", "debit": 10, "credit": 0, "description": "..."}]
create or replace function ledgeros.create_journal_entry(p_org uuid, p_date date, p_memo text, p_lines jsonb, p_post boolean default true, p_source text default 'manual', p_source_id uuid default null)
returns uuid language plpgsql as $$
declare eid uuid; l jsonb;
begin
  if not ledgeros.is_member(p_org) then raise exception 'Not a member of this organization'; end if;
  insert into ledgeros.journal_entries (org_id, entry_date, memo, status, source, source_id, created_by)
    values (p_org, coalesce(p_date, current_date), p_memo, 'draft', p_source, p_source_id, auth.uid()) returning id into eid;
  for l in select * from jsonb_array_elements(p_lines) loop
    insert into ledgeros.journal_lines (entry_id, org_id, account_id, debit, credit, description)
      values (eid, p_org, (l->>'account_id')::uuid, coalesce((l->>'debit')::numeric,0), coalesce((l->>'credit')::numeric,0), l->>'description');
  end loop;
  if p_post then update ledgeros.journal_entries set status = 'posted' where id = eid; end if;
  return eid;
end $$;

create or replace function ledgeros.post_entry(p_entry uuid) returns void language plpgsql as $$
begin update ledgeros.journal_entries set status = 'posted' where id = p_entry and status = 'draft'; end $$;

create or replace function ledgeros.reverse_entry(p_entry uuid) returns uuid language plpgsql as $$
declare e ledgeros.journal_entries; rid uuid;
begin
  select * into e from ledgeros.journal_entries where id = p_entry and status = 'posted';
  if not found then raise exception 'Only posted entries can be reversed'; end if;
  insert into ledgeros.journal_entries (org_id, entry_date, memo, status, source, reverses_id, created_by)
    values (e.org_id, current_date, 'Reversal of: ' || coalesce(e.memo,''), 'draft', 'reversal', e.id, auth.uid()) returning id into rid;
  insert into ledgeros.journal_lines (entry_id, org_id, account_id, debit, credit, description)
    select rid, org_id, account_id, credit, debit, description from ledgeros.journal_lines where entry_id = e.id;
  update ledgeros.journal_entries set status = 'posted' where id = rid;
  update ledgeros.journal_entries set status = 'reversed' where id = e.id;
  return rid;
end $$;

create or replace function ledgeros.create_invoice(p_org uuid, p_customer uuid, p_number text, p_issue date, p_due date, p_amount numeric, p_memo text)
returns uuid language plpgsql as $$
declare iid uuid; eid uuid;
begin
  insert into ledgeros.invoices (org_id, customer_id, number, issue_date, due_date, amount, memo) values (p_org, p_customer, p_number, p_issue, p_due, p_amount, p_memo) returning id into iid;
  eid := ledgeros.create_journal_entry(p_org, p_issue, 'Invoice ' || p_number,
    jsonb_build_array(jsonb_build_object('account_id', ledgeros.account_id(p_org,'1200'), 'debit', p_amount, 'credit', 0),
                      jsonb_build_object('account_id', ledgeros.account_id(p_org,'4000'), 'debit', 0, 'credit', p_amount)), true, 'invoice', iid);
  update ledgeros.invoices set entry_id = eid where id = iid;
  return iid;
end $$;

create or replace function ledgeros.pay_invoice(p_invoice uuid, p_bank_account uuid, p_date date default current_date) returns uuid language plpgsql as $$
declare i ledgeros.invoices; eid uuid; gl uuid;
begin
  select * into i from ledgeros.invoices where id = p_invoice and status = 'sent';
  if not found then raise exception 'Invoice is not open'; end if;
  select gl_account_id into gl from ledgeros.bank_accounts where id = p_bank_account and org_id = i.org_id;
  if gl is null then raise exception 'Choose a valid bank account'; end if;
  eid := ledgeros.create_journal_entry(i.org_id, p_date, 'Payment for invoice ' || i.number,
    jsonb_build_array(jsonb_build_object('account_id', gl, 'debit', i.amount, 'credit', 0),
                      jsonb_build_object('account_id', ledgeros.account_id(i.org_id,'1200'), 'debit', 0, 'credit', i.amount)), true, 'payment', i.id);
  update ledgeros.invoices set status = 'paid', paid_date = p_date, payment_entry_id = eid where id = i.id;
  insert into ledgeros.bank_transactions (org_id, bank_account_id, txn_date, description, amount, status, matched_entry_id)
    values (i.org_id, p_bank_account, p_date, 'Payment for invoice ' || i.number, i.amount, 'matched', eid);
  return eid;
end $$;

create or replace function ledgeros.void_invoice(p_invoice uuid) returns void language plpgsql as $$
declare i ledgeros.invoices;
begin
  select * into i from ledgeros.invoices where id = p_invoice and status = 'sent';
  if not found then raise exception 'Only open invoices can be voided'; end if;
  perform ledgeros.reverse_entry(i.entry_id);
  update ledgeros.invoices set status = 'void' where id = i.id;
end $$;

create or replace function ledgeros.approve_bill(p_bill uuid) returns uuid language plpgsql as $$
declare b ledgeros.bills; eid uuid;
begin
  select * into b from ledgeros.bills where id = p_bill and status = 'draft';
  if not found then raise exception 'Bill is not a draft'; end if;
  eid := ledgeros.create_journal_entry(b.org_id, b.bill_date, 'Bill ' || b.number,
    jsonb_build_array(jsonb_build_object('account_id', b.expense_account_id, 'debit', b.amount, 'credit', 0),
                      jsonb_build_object('account_id', ledgeros.account_id(b.org_id,'2000'), 'debit', 0, 'credit', b.amount)), true, 'bill', b.id);
  update ledgeros.bills set status = 'approved', entry_id = eid where id = b.id;
  return eid;
end $$;

create or replace function ledgeros.pay_bill(p_bill uuid, p_bank_account uuid, p_date date default current_date) returns uuid language plpgsql as $$
declare b ledgeros.bills; eid uuid; gl uuid;
begin
  select * into b from ledgeros.bills where id = p_bill and status = 'approved';
  if not found then raise exception 'Bill must be approved before payment'; end if;
  select gl_account_id into gl from ledgeros.bank_accounts where id = p_bank_account and org_id = b.org_id;
  if gl is null then raise exception 'Choose a valid bank account'; end if;
  eid := ledgeros.create_journal_entry(b.org_id, p_date, 'Payment for bill ' || b.number,
    jsonb_build_array(jsonb_build_object('account_id', ledgeros.account_id(b.org_id,'2000'), 'debit', b.amount, 'credit', 0),
                      jsonb_build_object('account_id', gl, 'debit', 0, 'credit', b.amount)), true, 'payment', b.id);
  update ledgeros.bills set status = 'paid', payment_entry_id = eid where id = b.id;
  insert into ledgeros.bank_transactions (org_id, bank_account_id, txn_date, description, amount, status, matched_entry_id)
    values (b.org_id, p_bank_account, p_date, 'Payment for bill ' || b.number, -b.amount, 'matched', eid);
  return eid;
end $$;


-- ---------- Reporting aggregates (security invoker: RLS applies) ----------
create or replace function ledgeros.account_balances(p_org uuid, p_from date default null, p_to date default null)
returns table (account_id uuid, code text, name text, type text, debit numeric, credit numeric) language sql stable as $$
  select a.id, a.code, a.name, a.type, coalesce(sum(l.debit),0), coalesce(sum(l.credit),0)
  from ledgeros.accounts a
  left join ledgeros.journal_lines l on l.account_id = a.id and l.org_id = a.org_id
    and exists (select 1 from ledgeros.journal_entries e where e.id = l.entry_id and e.status in ('posted','reversed')
                and (p_from is null or e.entry_date >= p_from) and (p_to is null or e.entry_date <= p_to))
  where a.org_id = p_org group by a.id, a.code, a.name, a.type order by a.code $$;

create or replace function ledgeros.monthly_activity(p_org uuid, p_months int default 12)
returns table (month date, revenue numeric, expenses numeric, cash numeric) language sql stable as $$
  select date_trunc('month', e.entry_date)::date,
    coalesce(sum(case when a.type = 'revenue' then l.credit - l.debit else 0 end),0),
    coalesce(sum(case when a.type = 'expense' then l.debit - l.credit else 0 end),0),
    coalesce(sum(case when a.id in (select gl_account_id from ledgeros.bank_accounts where org_id = p_org) then l.debit - l.credit else 0 end),0)
  from ledgeros.journal_lines l
  join ledgeros.journal_entries e on e.id = l.entry_id and e.status in ('posted','reversed')
  join ledgeros.accounts a on a.id = l.account_id
  where l.org_id = p_org and e.entry_date >= date_trunc('month', current_date) - make_interval(months => p_months - 1)
  group by 1 order by 1 $$;

-- ---------- Organization bootstrap ----------
create or replace function ledgeros.seed_organization(p_org uuid, p_sample boolean) returns void language plpgsql security definer set search_path = ledgeros as $$
declare cash uuid; ar uuid; ap uuid; rev uuid; eq uuid; sw uuid; rent uuid; bank uuid; cust1 uuid; cust2 uuid; cust3 uuid; v1 uuid; v2 uuid;
  i1 uuid; i2 uuid; i3 uuid; b1 uuid; b2 uuid; e uuid; per text := to_char(current_date,'YYYY-MM'); ord int := 0; t text;
begin
  insert into accounts (org_id, code, name, type) values
   (p_org,'1000','Cash','asset'),(p_org,'1200','Accounts Receivable','asset'),(p_org,'1500','Prepaid Expenses','asset'),(p_org,'1700','Fixed Assets','asset'),
   (p_org,'2000','Accounts Payable','liability'),(p_org,'2100','Accrued Liabilities','liability'),(p_org,'2200','Deferred Revenue','liability'),
   (p_org,'3000','Owner''s Equity','equity'),(p_org,'3100','Retained Earnings','equity'),
   (p_org,'4000','Subscription Revenue','revenue'),(p_org,'4100','Services Revenue','revenue'),
   (p_org,'5000','Cost of Revenue','expense'),(p_org,'6000','Salaries & Wages','expense'),(p_org,'6100','Software & Subscriptions','expense'),
   (p_org,'6200','Rent','expense'),(p_org,'6300','Marketing','expense'),(p_org,'6400','Professional Fees','expense'),(p_org,'6900','Other Expenses','expense')
  on conflict do nothing;
  select id into cash from accounts where org_id = p_org and code = '1000';
  insert into bank_accounts (org_id, name, gl_account_id) values (p_org, 'Operating account', cash) returning id into bank;
  foreach t in array array['Reconcile bank accounts','Review accounts receivable aging','Review accounts payable and approve bills','Post payroll and accrue liabilities','Recognise deferred revenue','Review prepaid and fixed assets','Flux review of income statement','Review trial balance','Lock the period'] loop
    ord := ord + 1; insert into close_tasks (org_id, period, title, position) values (p_org, per, t, ord);
  end loop;
  insert into notifications (org_id, title, body) values (p_org, 'Welcome to LedgerOS', 'Your workspace is ready with a chart of accounts and close checklist.');
  if p_sample then
    select id into ar from accounts where org_id = p_org and code='1200'; select id into ap from accounts where org_id = p_org and code='2000';
    select id into rev from accounts where org_id = p_org and code='4000'; select id into eq from accounts where org_id = p_org and code='3000';
    select id into sw from accounts where org_id = p_org and code='6100'; select id into rent from accounts where org_id = p_org and code='6200';
    insert into customers (org_id, name, email) values (p_org,'Northwind Analytics','ap@northwind.example') returning id into cust1;
    insert into customers (org_id, name, email) values (p_org,'Harbor & Pine Hospitality','billing@harborpine.example') returning id into cust2;
    insert into customers (org_id, name, email) values (p_org,'Lantern Advisory','finance@lantern.example') returning id into cust3;
    insert into vendors (org_id, name, email) values (p_org,'Cloudline Hosting','bills@cloudline.example') returning id into v1;
    insert into vendors (org_id, name, email) values (p_org,'Metro Office Leasing','rent@metro.example') returning id into v2;
    -- opening capital, posted directly to the ledger (needs a member context: run as definer)
    insert into journal_entries (org_id, entry_date, memo, status, source) values (p_org, current_date - 60, 'Opening capital', 'draft', 'manual') returning id into e;
    insert into journal_lines (entry_id, org_id, account_id, debit, credit) values (e, p_org, cash, 150000, 0), (e, p_org, eq, 0, 150000);
    update journal_entries set status='posted' where id = e;
    -- invoices
    insert into invoices (org_id, customer_id, number, issue_date, due_date, amount, memo) values (p_org, cust1,'INV-1001', current_date-45, current_date-15, 24000,'Annual platform subscription') returning id into i1;
    insert into invoices (org_id, customer_id, number, issue_date, due_date, amount, memo) values (p_org, cust2,'INV-1002', current_date-20, current_date+10, 18500,'Implementation services') returning id into i2;
    insert into invoices (org_id, customer_id, number, issue_date, due_date, amount, memo) values (p_org, cust3,'INV-1003', current_date-5, current_date+25, 9200,'Monthly retainer') returning id into i3;
    insert into journal_entries (org_id, entry_date, memo, status, source, source_id) select p_org, issue_date, 'Invoice '||number, 'draft','invoice', id from invoices where org_id = p_org;
    insert into journal_lines (entry_id, org_id, account_id, debit, credit) select je.id, p_org, ar, i.amount, 0 from journal_entries je join invoices i on i.id = je.source_id where je.org_id = p_org and je.source='invoice';
    insert into journal_lines (entry_id, org_id, account_id, debit, credit) select je.id, p_org, rev, 0, i.amount from journal_entries je join invoices i on i.id = je.source_id where je.org_id = p_org and je.source='invoice';
    update journal_entries set status='posted' where org_id = p_org and source='invoice';
    update invoices i set entry_id = je.id from journal_entries je where je.source_id = i.id and je.source='invoice' and i.org_id = p_org;
    -- bills
    insert into bills (org_id, vendor_id, number, bill_date, due_date, amount, expense_account_id) values (p_org, v1,'BILL-201', current_date-12, current_date+18, 3200, sw) returning id into b1;
    insert into bills (org_id, vendor_id, number, bill_date, due_date, amount, expense_account_id) values (p_org, v2,'BILL-202', current_date-3, current_date+27, 6500, rent) returning id into b2;
    insert into bank_transactions (org_id, bank_account_id, txn_date, description, amount, status) values
      (p_org, bank, current_date-10, 'ACH deposit Northwind Analytics', 12000, 'unmatched'),
      (p_org, bank, current_date-8, 'Card payment Cloudline', -640, 'unmatched'),
      (p_org, bank, current_date-2, 'Wire in Harbor & Pine', 6000, 'unmatched');
    insert into notifications (org_id, title, body) values (p_org, 'Sample data loaded', 'We added sample customers, vendors, invoices and bills so you can explore. Approve BILL-201 to see it hit the ledger.');
  end if;
end $$;

create or replace function ledgeros.create_organization(p_name text, p_sample boolean default false) returns uuid language plpgsql security definer set search_path = ledgeros as $$
declare oid uuid;
begin
  if auth.uid() is null then raise exception 'Not signed in'; end if;
  insert into organizations (name, created_by) values (p_name, auth.uid()) returning id into oid;
  insert into memberships (org_id, user_id, role) values (oid, auth.uid(), 'owner');
  insert into subscriptions (org_id) values (oid);
  perform seed_organization(oid, p_sample);
  insert into ledgeros.profiles (id, email, full_name, current_org)
    select u.id, u.email, coalesce(u.raw_user_meta_data->>'full_name', split_part(u.email, '@', 1)), oid from auth.users u where u.id = auth.uid()
  on conflict (id) do update set current_org = excluded.current_org;
  return oid;
end $$;

-- Idempotent first-visit bootstrap: concurrent requests for a new user create exactly one workspace.
create or replace function ledgeros.ensure_workspace(p_name text default 'My Company', p_sample boolean default true) returns uuid language plpgsql security definer set search_path = ledgeros as $$
declare oid uuid;
begin
  if auth.uid() is null then raise exception 'Not signed in'; end if;
  perform pg_advisory_xact_lock(hashtextextended(auth.uid()::text, 7));
  select org_id into oid from memberships where user_id = auth.uid() order by created_at limit 1;
  if oid is not null then return oid; end if;
  return ledgeros.create_organization(p_name, p_sample);
end $$;

-- NOTE: no trigger on auth.users. The app calls ledgeros.create_organization() on a user's first visit,
-- so other apps sharing this project are unaffected.

-- ---------- Row Level Security ----------
alter table ledgeros.leads enable row level security;
drop policy if exists "anyone can submit a lead" on ledgeros.leads;
create policy "anyone can submit a lead" on ledgeros.leads for insert to anon, authenticated with check (true);

alter table ledgeros.profiles enable row level security;
drop policy if exists "own profile" on ledgeros.profiles;
create policy "own profile" on ledgeros.profiles for all to authenticated using (id = auth.uid()) with check (id = auth.uid());

alter table ledgeros.organizations enable row level security;
drop policy if exists "members read org" on ledgeros.organizations;
drop policy if exists "owners update org" on ledgeros.organizations;
create policy "members read org" on ledgeros.organizations for select to authenticated using (ledgeros.is_member(id));
create policy "owners update org" on ledgeros.organizations for update to authenticated using (ledgeros.is_member(id)) with check (ledgeros.is_member(id));

alter table ledgeros.memberships enable row level security;
drop policy if exists "read own org memberships" on ledgeros.memberships;
create policy "read own org memberships" on ledgeros.memberships for select to authenticated using (ledgeros.is_member(org_id));

alter table ledgeros.subscriptions enable row level security;
drop policy if exists "members read subscription" on ledgeros.subscriptions;
create policy "members read subscription" on ledgeros.subscriptions for select to authenticated using (ledgeros.is_member(org_id));
-- No insert/update policy: subscriptions change only via the service role (Stripe webhook / admin).

alter table ledgeros.usage_events enable row level security;
drop policy if exists "members read usage" on ledgeros.usage_events; drop policy if exists "members add usage" on ledgeros.usage_events;
create policy "members read usage" on ledgeros.usage_events for select to authenticated using (ledgeros.is_member(org_id));
create policy "members add usage" on ledgeros.usage_events for insert to authenticated with check (ledgeros.is_member(org_id) and user_id = auth.uid());

do $$ declare t text; begin
  foreach t in array array['notifications','accounts','customers','vendors','bank_accounts','bank_transactions','close_tasks','documents','integration_requests','aura_messages','invoices','bills'] loop
    execute format('alter table ledgeros.%I enable row level security', t);
    execute format('drop policy if exists "member access" on ledgeros.%I', t);
    execute format('create policy "member access" on ledgeros.%I for all to authenticated using (ledgeros.is_member(org_id)) with check (ledgeros.is_member(org_id))', t);
  end loop;
  foreach t in array array['journal_entries','journal_lines'] loop
    execute format('alter table ledgeros.%I enable row level security', t);
    execute format('drop policy if exists "member access" on ledgeros.%I', t);
    execute format('create policy "member access" on ledgeros.%I for all to authenticated using (ledgeros.is_member(org_id)) with check (ledgeros.is_member(org_id))', t);
  end loop;
end $$;

-- ---------- Storage: private "documents" bucket, folders keyed by org id ----------
insert into storage.buckets (id, name, public) values ('ledgeros-documents', 'ledgeros-documents', false) on conflict (id) do nothing;
drop policy if exists "org members read documents" on storage.objects;
drop policy if exists "org members upload documents" on storage.objects;
drop policy if exists "org members delete documents" on storage.objects;
create policy "org members read documents" on storage.objects for select to authenticated
  using (bucket_id = 'ledgeros-documents' and ledgeros.is_member(((storage.foldername(name))[1])::uuid));
create policy "org members upload documents" on storage.objects for insert to authenticated
  with check (bucket_id = 'ledgeros-documents' and ledgeros.is_member(((storage.foldername(name))[1])::uuid));
create policy "org members delete documents" on storage.objects for delete to authenticated
  using (bucket_id = 'ledgeros-documents' and ledgeros.is_member(((storage.foldername(name))[1])::uuid));

-- ---------- Grants (RLS still applies to every row) ----------
grant select, insert, update, delete on all tables in schema ledgeros to authenticated;
grant insert on ledgeros.leads to anon;
revoke select, update, delete on ledgeros.leads from authenticated;
grant all on all tables in schema ledgeros to service_role;
grant usage, select on all sequences in schema ledgeros to authenticated, service_role;
grant execute on all functions in schema ledgeros to authenticated, service_role;
revoke execute on function ledgeros.seed_organization(uuid, boolean) from authenticated, anon;
alter default privileges in schema ledgeros grant select, insert, update, delete on tables to authenticated;
alter default privileges in schema ledgeros grant all on tables to service_role;
notify pgrst, 'reload schema';
