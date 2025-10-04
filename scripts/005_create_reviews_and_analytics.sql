-- Create reviews table
create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid not null references public.profiles(id) on delete cascade,
  restaurant_id uuid not null references public.restaurants(id) on delete cascade,
  order_id uuid references public.orders(id) on delete set null,
  
  rating integer not null check (rating >= 1 and rating <= 5),
  comment text,
  
  -- Review status
  is_approved boolean default true,
  is_flagged boolean default false,
  
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Create delivery zones table
create table if not exists public.delivery_zones (
  id uuid primary key default gen_random_uuid(),
  restaurant_id uuid not null references public.restaurants(id) on delete cascade,
  name text not null,
  polygon_coordinates jsonb not null, -- GeoJSON polygon
  delivery_fee decimal(10, 2) default 0.00,
  minimum_order_amount decimal(10, 2) default 0.00,
  estimated_delivery_time integer default 30, -- in minutes
  is_active boolean default true,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Create promotions table
create table if not exists public.promotions (
  id uuid primary key default gen_random_uuid(),
  restaurant_id uuid references public.restaurants(id) on delete cascade,
  
  title text not null,
  description text,
  promo_code text unique,
  
  -- Discount details
  discount_type text not null check (discount_type in ('percentage', 'fixed_amount', 'free_delivery')),
  discount_value decimal(10, 2) not null,
  minimum_order_amount decimal(10, 2) default 0.00,
  maximum_discount_amount decimal(10, 2),
  
  -- Usage limits
  usage_limit integer, -- null = unlimited
  usage_count integer default 0,
  usage_limit_per_customer integer default 1,
  
  -- Validity
  start_date timestamp with time zone not null,
  end_date timestamp with time zone not null,
  is_active boolean default true,
  
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Create promotion usage table
create table if not exists public.promotion_usage (
  id uuid primary key default gen_random_uuid(),
  promotion_id uuid not null references public.promotions(id) on delete cascade,
  customer_id uuid not null references public.profiles(id) on delete cascade,
  order_id uuid not null references public.orders(id) on delete cascade,
  discount_amount decimal(10, 2) not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Create analytics events table for tracking
create table if not exists public.analytics_events (
  id uuid primary key default gen_random_uuid(),
  event_type text not null, -- 'page_view', 'restaurant_view', 'order_placed', etc.
  user_id uuid references public.profiles(id) on delete set null,
  restaurant_id uuid references public.restaurants(id) on delete set null,
  order_id uuid references public.orders(id) on delete set null,
  
  -- Event data
  event_data jsonb,
  
  -- Session info
  session_id text,
  ip_address inet,
  user_agent text,
  
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS for all tables
alter table public.reviews enable row level security;
alter table public.delivery_zones enable row level security;
alter table public.promotions enable row level security;
alter table public.promotion_usage enable row level security;
alter table public.analytics_events enable row level security;

-- RLS policies for reviews
create policy "reviews_select_all"
  on public.reviews for select
  using (is_approved = true);

create policy "reviews_select_own"
  on public.reviews for select
  using (customer_id = auth.uid());

create policy "reviews_select_restaurant_owner"
  on public.reviews for select
  using (
    exists (
      select 1 from public.restaurants r
      where r.id = restaurant_id and r.owner_id = auth.uid()
    )
  );

create policy "reviews_insert_customer"
  on public.reviews for insert
  with check (customer_id = auth.uid());

create policy "reviews_update_own"
  on public.reviews for update
  using (customer_id = auth.uid());

-- Admin can manage all reviews
create policy "reviews_admin_all"
  on public.reviews for all
  using (
    exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.user_type = 'admin'
    )
  );

-- RLS policies for delivery zones
create policy "delivery_zones_select_all"
  on public.delivery_zones for select
  using (true);

create policy "delivery_zones_manage_owner"
  on public.delivery_zones for all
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

-- RLS policies for promotions
create policy "promotions_select_active"
  on public.promotions for select
  using (is_active = true and start_date <= now() and end_date >= now());

create policy "promotions_manage_owner"
  on public.promotions for all
  using (
    restaurant_id is null or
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

-- RLS policies for promotion usage
create policy "promotion_usage_select_own"
  on public.promotion_usage for select
  using (customer_id = auth.uid());

create policy "promotion_usage_insert_own"
  on public.promotion_usage for insert
  with check (customer_id = auth.uid());

-- RLS policies for analytics events
create policy "analytics_events_insert_all"
  on public.analytics_events for insert
  with check (true);

create policy "analytics_events_select_admin"
  on public.analytics_events for select
  using (
    exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.user_type = 'admin'
    )
  );

-- Add updated_at triggers
create trigger reviews_updated_at
  before update on public.reviews
  for each row
  execute function public.handle_updated_at();

create trigger promotions_updated_at
  before update on public.promotions
  for each row
  execute function public.handle_updated_at();

-- Function to update restaurant ratings
create or replace function update_restaurant_rating()
returns trigger
language plpgsql
as $$
begin
  if TG_OP = 'INSERT' or TG_OP = 'UPDATE' then
    update public.restaurants
    set 
      average_rating = (
        select round(avg(rating)::numeric, 2)
        from public.reviews
        where restaurant_id = NEW.restaurant_id and is_approved = true
      ),
      total_reviews = (
        select count(*)
        from public.reviews
        where restaurant_id = NEW.restaurant_id and is_approved = true
      )
    where id = NEW.restaurant_id;
    return NEW;
  elsif TG_OP = 'DELETE' then
    update public.restaurants
    set 
      average_rating = (
        select coalesce(round(avg(rating)::numeric, 2), 0)
        from public.reviews
        where restaurant_id = OLD.restaurant_id and is_approved = true
      ),
      total_reviews = (
        select count(*)
        from public.reviews
        where restaurant_id = OLD.restaurant_id and is_approved = true
      )
    where id = OLD.restaurant_id;
    return OLD;
  end if;
  return null;
end;
$$;

-- Create trigger to update restaurant ratings
create trigger update_restaurant_rating_trigger
  after insert or update or delete on public.reviews
  for each row
  execute function update_restaurant_rating();

-- Create indexes for better performance
create index if not exists idx_reviews_restaurant_id on public.reviews(restaurant_id);
create index if not exists idx_reviews_customer_id on public.reviews(customer_id);
create index if not exists idx_reviews_is_approved on public.reviews(is_approved);
create index if not exists idx_delivery_zones_restaurant_id on public.delivery_zones(restaurant_id);
create index if not exists idx_promotions_restaurant_id on public.promotions(restaurant_id);
create index if not exists idx_promotions_promo_code on public.promotions(promo_code);
create index if not exists idx_promotions_active on public.promotions(is_active, start_date, end_date);
create index if not exists idx_analytics_events_type on public.analytics_events(event_type);
create index if not exists idx_analytics_events_created_at on public.analytics_events(created_at);
