-- Create menu categories table
create table if not exists public.menu_categories (
  id uuid primary key default gen_random_uuid(),
  restaurant_id uuid not null references public.restaurants(id) on delete cascade,
  name text not null,
  description text,
  display_order integer default 0,
  is_active boolean default true,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Create menu items table
create table if not exists public.menu_items (
  id uuid primary key default gen_random_uuid(),
  restaurant_id uuid not null references public.restaurants(id) on delete cascade,
  category_id uuid references public.menu_categories(id) on delete set null,
  name text not null,
  description text,
  price decimal(10, 2) not null,
  image_url text,
  
  -- Item details
  is_available boolean default true,
  is_vegetarian boolean default false,
  is_vegan boolean default false,
  is_gluten_free boolean default false,
  is_spicy boolean default false,
  calories integer,
  prep_time integer, -- in minutes
  
  -- Inventory
  is_limited_quantity boolean default false,
  quantity_available integer,
  
  display_order integer default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Create menu item options table (for customizations)
create table if not exists public.menu_item_options (
  id uuid primary key default gen_random_uuid(),
  menu_item_id uuid not null references public.menu_items(id) on delete cascade,
  name text not null, -- e.g., "Size", "Spice Level"
  is_required boolean default false,
  max_selections integer default 1,
  display_order integer default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Create menu item option values table
create table if not exists public.menu_item_option_values (
  id uuid primary key default gen_random_uuid(),
  option_id uuid not null references public.menu_item_options(id) on delete cascade,
  name text not null, -- e.g., "Large", "Medium Spicy"
  price_adjustment decimal(10, 2) default 0.00,
  display_order integer default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS for all menu tables
alter table public.menu_categories enable row level security;
alter table public.menu_items enable row level security;
alter table public.menu_item_options enable row level security;
alter table public.menu_item_option_values enable row level security;

-- RLS policies for menu categories
create policy "menu_categories_select_all"
  on public.menu_categories for select
  using (true);

create policy "menu_categories_manage_owner"
  on public.menu_categories for all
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

-- RLS policies for menu items
create policy "menu_items_select_all"
  on public.menu_items for select
  using (true);

create policy "menu_items_manage_owner"
  on public.menu_items for all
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

-- RLS policies for menu item options
create policy "menu_item_options_select_all"
  on public.menu_item_options for select
  using (true);

create policy "menu_item_options_manage_owner"
  on public.menu_item_options for all
  using (
    exists (
      select 1 from public.menu_items mi
      join public.restaurants r on r.id = mi.restaurant_id
      where mi.id = menu_item_id and (
        r.owner_id = auth.uid() or
        exists (
          select 1 from public.profiles p
          where p.id = auth.uid() and p.user_type = 'admin'
        )
      )
    )
  );

-- RLS policies for menu item option values
create policy "menu_item_option_values_select_all"
  on public.menu_item_option_values for select
  using (true);

create policy "menu_item_option_values_manage_owner"
  on public.menu_item_option_values for all
  using (
    exists (
      select 1 from public.menu_item_options mio
      join public.menu_items mi on mi.id = mio.menu_item_id
      join public.restaurants r on r.id = mi.restaurant_id
      where mio.id = option_id and (
        r.owner_id = auth.uid() or
        exists (
          select 1 from public.profiles p
          where p.id = auth.uid() and p.user_type = 'admin'
        )
      )
    )
  );

-- Add updated_at triggers
create trigger menu_categories_updated_at
  before update on public.menu_categories
  for each row
  execute function public.handle_updated_at();

create trigger menu_items_updated_at
  before update on public.menu_items
  for each row
  execute function public.handle_updated_at();

-- Create indexes for better performance
create index if not exists idx_menu_categories_restaurant_id on public.menu_categories(restaurant_id);
create index if not exists idx_menu_items_restaurant_id on public.menu_items(restaurant_id);
create index if not exists idx_menu_items_category_id on public.menu_items(category_id);
create index if not exists idx_menu_items_is_available on public.menu_items(is_available);
create index if not exists idx_menu_item_options_menu_item_id on public.menu_item_options(menu_item_id);
create index if not exists idx_menu_item_option_values_option_id on public.menu_item_option_values(option_id);
