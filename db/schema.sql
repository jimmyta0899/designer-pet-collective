-- Custom account system (A2). Run once against the Neon / Vercel Postgres DB.
-- psql "$DATABASE_URL" -f db/schema.sql

create table if not exists users (
  id                uuid primary key,
  email             text not null,
  email_normalized  text not null unique,
  password_hash     text,
  clerk_user_id     text unique,
  name              text,
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now()
);

-- A Clerk user row has password_hash = null and clerk_user_id set.
-- A local user row has password_hash set and clerk_user_id null.
-- When Clerk signs in with an email that already has a local row, the row is
-- merged by email_normalized, so switching providers does not lose orders.

create table if not exists sessions (
  token_hash   text primary key,
  user_id      uuid not null references users(id) on delete cascade,
  expires_at   timestamptz not null,
  created_at   timestamptz not null default now()
);
create index if not exists sessions_user_idx on sessions(user_id);
create index if not exists sessions_expiry_idx on sessions(expires_at);

create table if not exists password_resets (
  token_hash  text primary key,
  user_id     uuid not null references users(id) on delete cascade,
  expires_at  timestamptz not null,
  used_at     timestamptz,
  created_at  timestamptz not null default now()
);

create table if not exists orders (
  id                uuid primary key,
  user_id           uuid references users(id) on delete set null,
  email             text not null,
  status            text not null default 'paid',
  payment_method    text,
  payment_ref       text,
  subtotal_cents    integer not null,
  shipping_cents    integer not null,
  total_cents       integer not null,
  currency          text not null default 'USD',
  lines             jsonb not null,
  created_at        timestamptz not null default now()
);
create index if not exists orders_user_idx on orders(user_id, created_at desc);
create index if not exists orders_email_idx on orders(lower(email), created_at desc);
