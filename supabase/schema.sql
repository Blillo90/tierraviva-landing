create table products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text,
  price numeric(10,2) not null,
  stock integer default 0,
  images text[],
  category text,
  stripe_price_id text,
  active boolean default true,
  created_at timestamptz default now()
);

create table orders (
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

alter table products enable row level security;
alter table orders enable row level security;
create policy "Products públicos" on products for select using (active = true);
create policy "Insert orders desde server" on orders for insert with check (true);

create or replace function decrement_stock(product_id uuid, amount integer)
returns void as $$
  update products set stock = greatest(0, stock - amount) where id = product_id;
$$ language sql security definer;
