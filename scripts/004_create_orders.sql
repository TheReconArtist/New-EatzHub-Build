-- Create orders table
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid not null references public.profiles(id) on delete cascade,
  restaurant_id uuid not null references public.restaurants(id) on delete cascade,
  delivery_driver_id uuid references public.profiles(id) on delete set null,
  
  -- Order details
  order_number text not null unique,
  status text not null check (status in ('pending', 'confirmed', 'preparing', 'ready', 'out_for_delivery', 'delivered', 'cancelled')) default 'pending',
  
  -- Pricing
  subtotal decimal(10, 2) not null,
  delivery_fee decimal(10, 2) default 0.00,
  service_fee decimal(10, 2) default 0.00,
  tax_amount decimal(10, 2) default 0.00,
  tip_amount decimal(10, 2) default 0.00,
  total_amount decimal(10, 2) not null,
  
  -- Delivery information
  delivery_address_id uuid references public.customer_addresses(id) on delete set null,
  delivery_instructions text,
  estimated_delivery_time timestamp with time zone,
  actual_delivery_time timestamp with time zone,
  
  -- Payment
  payment_status text not null check (payment_status in ('pending', 'paid', 'failed', 'refunded')) default 'pending',
  payment_method text, -- 'card', 'cash', etc.
  payment_intent_id text, -- Stripe payment intent ID
  
  -- Timestamps
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Create order items table
create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  menu_item_id uuid not null references public.menu_items(id) on delete cascade,
  quantity integer not null default 1,
  unit_price decimal(10, 2) not null,
  total_price decimal(10, 2) not null,
  special_instructions text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Create order item options table (for selected customizations)
create table if not exists public.order_item_options (
  id uuid primary key default gen_random_uuid(),
  order_item_id uuid not null references public.order_items(id) on delete cascade,
  option_value_id uuid not null references public.menu_item_option_values(id) on delete cascade,
  price_adjustment decimal(10, 2) default 0.00,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Create order status history table
create table if not exists public.order_status_history (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  status text not null,
  notes text,
  changed_by uuid references public.profiles(id) on delete set null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS for all order tables
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.order_item_options enable row level security;
alter table public.order_status_history enable row level security;

-- RLS policies for orders
create policy "orders_select_own"
  on public.orders for select
  using (
    customer_id = auth.uid() or
    delivery_driver_id = auth.uid() or
    exists (
      select 1 from public.restaurants r
      where r.id = restaurant_id and r.owner_id = auth.uid()
    ) or
    exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.user_type = 'admin'
    )
  );

create policy "orders_insert_customer"
  on public.orders for insert
  with check (customer_id = auth.uid());

create policy "orders_update_stakeholders"
  on public.orders for update
  using (
    customer_id = auth.uid() or
    delivery_driver_id = auth.uid() or
    exists (
      select 1 from public.restaurants r
      where r.id = restaurant_id and r.owner_id = auth.uid()
    ) or
    exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.user_type = 'admin'
    )
  );

-- RLS policies for order items
create policy "order_items_select_via_order"
  on public.order_items for select
  using (
    exists (
      select 1 from public.orders o
      where o.id = order_id and (
        o.customer_id = auth.uid() or
        o.delivery_driver_id = auth.uid() or
        exists (
          select 1 from public.restaurants r
          where r.id = o.restaurant_id and r.owner_id = auth.uid()
        ) or
        exists (
          select 1 from public.profiles p
          where p.id = auth.uid() and p.user_type = 'admin'
        )
      )
    )
  );

create policy "order_items_insert_via_order"
  on public.order_items for insert
  with check (
    exists (
      select 1 from public.orders o
      where o.id = order_id and o.customer_id = auth.uid()
    )
  );

-- Similar policies for order_item_options and order_status_history
create policy "order_item_options_select_via_order"
  on public.order_item_options for select
  using (
    exists (
      select 1 from public.order_items oi
      join public.orders o on o.id = oi.order_id
      where oi.id = order_item_id and (
        o.customer_id = auth.uid() or
        o.delivery_driver_id = auth.uid() or
        exists (
          select 1 from public.restaurants r
          where r.id = o.restaurant_id and r.owner_id = auth.uid()
        ) or
        exists (
          select 1 from public.profiles p
          where p.id = auth.uid() and p.user_type = 'admin'
        )
      )
    )
  );

create policy "order_item_options_insert_via_order"
  on public.order_item_options for insert
  with check (
    exists (
      select 1 from public.order_items oi
      join public.orders o on o.id = oi.order_id
      where oi.id = order_item_id and o.customer_id = auth.uid()
    )
  );

create policy "order_status_history_select_via_order"
  on public.order_status_history for select
  using (
    exists (
      select 1 from public.orders o
      where o.id = order_id and (
        o.customer_id = auth.uid() or
        o.delivery_driver_id = auth.uid() or
        exists (
          select 1 from public.restaurants r
          where r.id = o.restaurant_id and r.owner_id = auth.uid()
        ) or
        exists (
          select 1 from public.profiles p
          where p.id = auth.uid() and p.user_type = 'admin'
        )
      )
    )
  );

create policy "order_status_history_insert_stakeholders"
  on public.order_status_history for insert
  with check (
    exists (
      select 1 from public.orders o
      where o.id = order_id and (
        o.customer_id = auth.uid() or
        o.delivery_driver_id = auth.uid() or
        exists (
          select 1 from public.restaurants r
          where r.id = o.restaurant_id and r.owner_id = auth.uid()
        ) or
        exists (
          select 1 from public.profiles p
          where p.id = auth.uid() and p.user_type = 'admin'
        )
      )
    )
  );

-- Add updated_at trigger to orders
create trigger orders_updated_at
  before update on public.orders
  for each row
  execute function public.handle_updated_at();

-- Function to generate order numbers
create or replace function generate_order_number()
returns text
language plpgsql
as $$
declare
  new_number text;
begin
  new_number := 'EH' || to_char(now(), 'YYYYMMDD') || '-' || lpad(floor(random() * 10000)::text, 4, '0');
  return new_number;
end;
$$;

-- Create indexes for better performance
create index if not exists idx_orders_customer_id on public.orders(customer_id);
create index if not exists idx_orders_restaurant_id on public.orders(restaurant_id);
create index if not exists idx_orders_delivery_driver_id on public.orders(delivery_driver_id);
create index if not exists idx_orders_status on public.orders(status);
create index if not exists idx_orders_created_at on public.orders(created_at);
create index if not exists idx_order_items_order_id on public.order_items(order_id);
create index if not exists idx_order_status_history_order_id on public.order_status_history(order_id);
