-- ============================================================
-- MLBB Stats — Supabase (PostgreSQL) Schema
-- Run this in the Supabase SQL Editor
-- ============================================================

create extension if not exists "pg_trgm";

-- ============================================================
-- heroes
-- ============================================================
create table if not exists heroes (
  id              bigserial primary key,
  hero_slug       text not null unique,
  hero_id_ext     text,
  name            text not null,
  title           text,
  portrait_url    text,
  splash_url      text,
  roles           text[] not null default '{}',
  lanes           text[] not null default '{}',
  specialty       text,
  resource_type   text,
  release_year    int,
  difficulty      int,
  lore            text,
  hp              int,
  hp_regen        numeric(8,2),
  mana            int,
  mana_regen      numeric(8,2),
  physical_atk    int,
  magic_power     int,
  armor           int,
  magic_resist    int,
  physical_pen    numeric(8,2),
  magic_pen       numeric(8,2),
  attack_spd      numeric(8,4),
  move_spd        int,
  skills          jsonb default '[]',
  raw_data        jsonb,
  cached_at       timestamptz not null default now(),
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

create index if not exists heroes_slug_idx     on heroes (hero_slug);
create index if not exists heroes_roles_idx    on heroes using gin (roles);
create index if not exists heroes_name_trgm_idx on heroes using gin (name gin_trgm_ops);

-- ============================================================
-- hero_stats
-- ============================================================
create table if not exists hero_stats (
  id              bigserial primary key,
  hero_slug       text not null references heroes(hero_slug) on delete cascade,
  rank_bracket    text not null default 'all',
  days_window     int  not null default 7,
  win_rate        numeric(6,4),
  pick_rate       numeric(6,4),
  ban_rate        numeric(6,4),
  use_rate        numeric(6,4),
  sample_size     bigint,
  tier_label      text,
  raw_data        jsonb,
  cached_at       timestamptz not null default now(),
  unique (hero_slug, rank_bracket, days_window)
);

create index if not exists hero_stats_slug_idx on hero_stats (hero_slug);
create index if not exists hero_stats_tier_idx on hero_stats (tier_label, rank_bracket);

-- ============================================================
-- hero_builds
-- ============================================================
create table if not exists hero_builds (
  id              bigserial primary key,
  hero_slug       text not null references heroes(hero_slug) on delete cascade,
  build_source    text not null default 'official',
  title           text,
  items           jsonb not null default '[]',
  emblems         jsonb default '[]',
  spells          jsonb default '[]',
  notes           text,
  author          text,
  source_url      text,
  cached_at       timestamptz not null default now(),
  created_at      timestamptz not null default now()
);

create index if not exists hero_builds_slug_idx on hero_builds (hero_slug, build_source);

-- ============================================================
-- hero_counters
-- ============================================================
create table if not exists hero_counters (
  id              bigserial primary key,
  hero_slug       text not null references heroes(hero_slug) on delete cascade,
  relation_type   text not null,
  related_slug    text not null,
  score           numeric(8,4),
  rank_bracket    text not null default 'all',
  days_window     int  not null default 7,
  raw_data        jsonb,
  cached_at       timestamptz not null default now(),
  unique (hero_slug, relation_type, related_slug, rank_bracket, days_window)
);

create index if not exists hero_counters_slug_idx on hero_counters (hero_slug, relation_type);

-- ============================================================
-- game_items
-- ============================================================
create table if not exists game_items (
  id              bigserial primary key,
  item_id_ext     text unique,
  name            text not null,
  category        text,
  tier            int,
  price           int,
  icon_url        text,
  description     text,
  stats           jsonb default '{}',
  raw_data        jsonb,
  cached_at       timestamptz not null default now()
);

-- ============================================================
-- game_emblems
-- ============================================================
create table if not exists game_emblems (
  id              bigserial primary key,
  emblem_id_ext   text unique,
  name            text not null,
  icon_url        text,
  talents         jsonb default '[]',
  raw_data        jsonb,
  cached_at       timestamptz not null default now()
);

-- ============================================================
-- tournament_matches
-- ============================================================
create table if not exists tournament_matches (
  id              bigserial primary key,
  pandascore_id   bigint unique not null,
  tournament_id   bigint,
  tournament_name text,
  league_name     text,
  serie_name      text,
  status          text,
  match_type      text,
  number_of_games int,
  scheduled_at    timestamptz,
  finished_at     timestamptz,
  team_a_id       bigint,
  team_a_name     text,
  team_a_image    text,
  team_a_score    int,
  team_b_id       bigint,
  team_b_name     text,
  team_b_image    text,
  team_b_score    int,
  winner_id       bigint,
  stream_url      text,
  raw_data        jsonb,
  cached_at       timestamptz not null default now()
);

create index if not exists matches_status_idx     on tournament_matches (status, scheduled_at desc);
create index if not exists matches_tournament_idx on tournament_matches (tournament_id);

-- ============================================================
-- user_favorites (with RLS)
-- ============================================================
create table if not exists user_favorites (
  id              bigserial primary key,
  user_id         uuid not null,
  hero_slug       text not null references heroes(hero_slug) on delete cascade,
  created_at      timestamptz not null default now(),
  unique (user_id, hero_slug)
);

create index if not exists user_favorites_user_idx on user_favorites (user_id);

alter table user_favorites enable row level security;

create policy "users_own_favorites" on user_favorites
  for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- ============================================================
-- cache_metadata
-- ============================================================
create table if not exists cache_metadata (
  resource_key    text primary key,
  last_synced_at  timestamptz,
  record_count    int,
  notes           text
);
