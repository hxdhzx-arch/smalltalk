-- ============================================
-- 谈资银行 — Supabase 数据库初始化脚本
-- 在 Supabase 后台 → SQL Editor → New Query 中执行
-- ============================================

-- 1. 用户画像表：存人设类型，与 auth.users 一对一
create table profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  persona text not null,
  created_at timestamptz default now()
);

-- 2. 谈资表：存每条谈资，关联到用户
create table talks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  original text not null,
  suggestion text not null,
  scene text not null,
  created_at timestamptz default now()
);

-- 3. 行级安全（RLS）：每个用户只能读写自己的数据

alter table profiles enable row level security;
alter table talks enable row level security;

-- profiles 表策略
create policy "用户只能读自己的画像" on profiles
  for select using (auth.uid() = id);

create policy "用户只能写自己的画像" on profiles
  for insert with check (auth.uid() = id);

create policy "用户只能改自己的画像" on profiles
  for update using (auth.uid() = id);

-- talks 表策略
create policy "用户只能读自己的谈资" on talks
  for select using (auth.uid() = user_id);

create policy "用户只能写自己的谈资" on talks
  for insert with check (auth.uid() = user_id);
