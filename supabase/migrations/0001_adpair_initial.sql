create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.entitlements (
  user_id uuid primary key references auth.users(id) on delete cascade,
  stripe_customer_id text,
  stripe_subscription_id text,
  plan text not null default 'none' check (plan in ('none', 'pack', 'studio')),
  status text not null default 'inactive' check (status in ('inactive', 'active', 'past_due', 'canceled')),
  credits_remaining integer not null default 0 check (credits_remaining >= 0),
  renews_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.campaigns (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  share_slug text not null unique,
  input jsonb not null,
  output jsonb not null,
  raw_output jsonb,
  status text not null default 'complete' check (status in ('draft', 'generating', 'complete', 'failed')),
  public_share_enabled boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.campaign_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  campaign_id uuid references public.campaigns(id) on delete set null,
  event_type text not null,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create or replace function public.touch_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger profiles_touch_updated_at
before update on public.profiles
for each row execute function public.touch_updated_at();

create trigger entitlements_touch_updated_at
before update on public.entitlements
for each row execute function public.touch_updated_at();

create trigger campaigns_touch_updated_at
before update on public.campaigns
for each row execute function public.touch_updated_at();

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email)
  values (new.id, new.email)
  on conflict (id) do update set email = excluded.email;

  insert into public.entitlements (user_id)
  values (new.id)
  on conflict (user_id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created_adpair on auth.users;
create trigger on_auth_user_created_adpair
after insert on auth.users
for each row execute function public.handle_new_user();

create or replace function public.consume_campaign_credit(p_user_id uuid)
returns integer
language plpgsql
security definer
set search_path = public
as $$
declare
  next_credits integer;
begin
  update public.entitlements
  set credits_remaining = credits_remaining - 1
  where user_id = p_user_id
    and status = 'active'
    and credits_remaining > 0
  returning credits_remaining into next_credits;

  if next_credits is null then
    raise exception 'No campaign credits remaining';
  end if;

  return next_credits;
end;
$$;

alter table public.profiles enable row level security;
alter table public.entitlements enable row level security;
alter table public.campaigns enable row level security;
alter table public.campaign_events enable row level security;

create policy "profiles are visible to owner"
on public.profiles for select
to authenticated
using (auth.uid() = id);

create policy "profiles are editable by owner"
on public.profiles for update
to authenticated
using (auth.uid() = id)
with check (auth.uid() = id);

create policy "entitlements are visible to owner"
on public.entitlements for select
to authenticated
using (auth.uid() = user_id);

create policy "campaigns are visible to owner"
on public.campaigns for select
to authenticated
using (auth.uid() = user_id);

create policy "campaigns can be inserted by owner"
on public.campaigns for insert
to authenticated
with check (auth.uid() = user_id);

create policy "campaigns can be updated by owner"
on public.campaigns for update
to authenticated
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

create policy "campaign events are visible to owner"
on public.campaign_events for select
to authenticated
using (auth.uid() = user_id);

grant execute on function public.consume_campaign_credit(uuid) to service_role;
