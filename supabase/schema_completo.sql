-- ============================================================
-- TIERRA VIVA CERÁMICA — Schema completo
-- Pega todo esto en Supabase SQL Editor y ejecuta de una vez
-- ============================================================

-- TABLAS BASE
create table if not exists products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text,
  price numeric(10,2) not null,
  stock integer default 0,
  images text[],
  category text,
  stripe_price_id text,
  active boolean default true,
  discount integer default 0,
  featured boolean default false,
  slug text,
  created_at timestamptz default now()
);

create table if not exists orders (
  id uuid primary key default gen_random_uuid(),
  stripe_session_id text unique,
  customer_email text not null,
  customer_name text,
  items jsonb not null,
  total numeric(10,2) not null,
  status text default 'pending',
  shipping_address jsonb,
  created_at timestamptz default now()
);

create table if not exists categories (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  slug text not null unique,
  created_at timestamptz default now()
);

-- RLS
alter table products enable row level security;
alter table orders enable row level security;
alter table categories enable row level security;

-- Policies products
create policy "Products públicos" on products for select using (active = true);
create policy "Products admin" on products for all using (auth.role() = 'authenticated');

-- Policies orders
create policy "Insert orders desde server" on orders for insert with check (true);

-- Policies categories
create policy "Categories read" on categories for select using (true);
create policy "Categories admin" on categories for all using (auth.role() = 'authenticated');

-- Función stock
create or replace function decrement_stock(product_id uuid, amount integer)
returns void as $$
  update products set stock = greatest(0, stock - amount) where id = product_id;
$$ language sql security definer;

-- Storage bucket imágenes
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
