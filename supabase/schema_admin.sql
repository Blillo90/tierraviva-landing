-- ============================================================
-- Admin schema extensions for Tierra Viva Cerámica
-- Run this AFTER schema.sql
-- ============================================================

-- Add new columns to products
alter table products add column if not exists discount integer default 0;
alter table products add column if not exists featured boolean default false;
alter table products add column if not exists slug text;

-- Categories table
create table if not exists categories (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  slug text not null unique,
  created_at timestamptz default now()
);

alter table categories enable row level security;
create policy "Categories read" on categories for select using (true);
create policy "Categories admin" on categories for all using (auth.role() = 'authenticated');

-- Admin policy on products (in addition to the public select that already exists)
create policy "Products admin" on products for all using (auth.role() = 'authenticated');

-- ============================================================
-- Storage bucket for product images
-- ============================================================
insert into storage.buckets (id, name, public)
  values ('product-images', 'product-images', true)
  on conflict do nothing;

create policy "Storage public read"
  on storage.objects for select
  using (bucket_id = 'product-images');

create policy "Storage admin write"
  on storage.objects for insert
  with check (bucket_id = 'product-images' and auth.role() = 'authenticated');

create policy "Storage admin delete"
  on storage.objects for delete
  using (bucket_id = 'product-images' and auth.role() = 'authenticated');
