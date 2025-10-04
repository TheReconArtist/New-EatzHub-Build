-- Create restaurants table
create table if not exists public.restaurants (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles(id) on delete cascade,
  name text not null,
  description text,
  cuisine_type text not null,
  phone text,
  email text,
  website_url text,
  logo_url text,
  cover_image_url text,
  
  -- Address information
  street_address text not null,
  city text not null,
  state text not null,
  postal_code text not null,
  country text not null default 'US',
  latitude decimal(10, 8),
  longitude decimal(11, 8),
  
  -- Business information
  business_license text,
  tax_id text,
  
  -- Operational details
  is_active boolean default true,
  is_accepting_orders boolean default true,
  delivery_fee decimal(10, 2) default 0.00,
  minimum_order_amount decimal(10, 2) default 0.00,
  estimated_delivery_time integer default 30, -- in minutes
  
  -- Ratings
  average_rating decimal(3, 2) default 0.00,
  total_reviews integer default 0,
  
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS
alter table public.restaurants enable row level security;

-- RLS policies for restaurants
create policy "restaurants_select_all"
  on public.restaurants for select
  using (true); -- Anyone can view restaurants

create policy "restaurants_insert_owner"
  on public.restaurants for insert
  with check (
    owner_id = auth.uid() and
    exists (
      select 1 from public.profiles
      where id = auth.uid() and user_type in ('restaurant_owner', 'admin')
    )
  );

create policy "restaurants_update_owner"
  on public.restaurants for update
  using (
    owner_id = auth.uid() or
    exists (
      select 1 from public.profiles
      where id = auth.uid() and user_type = 'admin'
    )
  );

create policy "restaurants_delete_owner"
  on public.restaurants for delete
  using (
    owner_id = auth.uid() or
    exists (
      select 1 from public.profiles
      where id = auth.uid() and user_type = 'admin'
    )
  );

-- Create restaurant hours table
create table if not exists public.restaurant_hours (
  id uuid primary key default gen_random_uuid(),
  restaurant_id uuid not null references public.restaurants(id) on delete cascade,
  day_of_week integer not null check (day_of_week >= 0 and day_of_week <= 6), -- 0 = Sunday
  open_time time,
  close_time time,
  is_closed boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS
alter table public.restaurant_hours enable row level security;

-- RLS policies for restaurant hours
create policy "restaurant_hours_select_all"
  on public.restaurant_hours for select
  using (true);

create policy "restaurant_hours_manage_owner"
  on public.restaurant_hours for all
  using (
    exists (
      select 1 from public.restaurants r
      where r.id = restaurant_id and (
        r.owner_id = auth.uid() or
        exists (
          select 1 from public.profiles p
          where p.id = auth.uid() and p.user_type = 'admin'
        )
      )
    )
  );

-- Add updated_at trigger to restaurants
create trigger restaurants_updated_at
  before update on public.restaurants
  for each row
  execute function public.handle_updated_at();

-- Create indexes for better performance
create index if not exists idx_restaurants_owner_id on public.restaurants(owner_id);
create index if not exists idx_restaurants_cuisine_type on public.restaurants(cuisine_type);
create index if not exists idx_restaurants_city on public.restaurants(city);
create index if not exists idx_restaurants_is_active on public.restaurants(is_active);
create index if not exists idx_restaurant_hours_restaurant_id on public.restaurant_hours(restaurant_id);
