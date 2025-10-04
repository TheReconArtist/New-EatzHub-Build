-- Create restaurants table
CREATE TABLE IF NOT EXISTS public.restaurants (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  image_url TEXT,
  cuisine_type TEXT NOT NULL,
  rating DECIMAL(2,1) DEFAULT 0.0,
  delivery_time_min INTEGER DEFAULT 30,
  delivery_time_max INTEGER DEFAULT 45,
  delivery_fee DECIMAL(10,2) DEFAULT 2.99,
  minimum_order DECIMAL(10,2) DEFAULT 15.00,
  is_featured BOOLEAN DEFAULT false,
  is_active BOOLEAN DEFAULT true,
  address TEXT NOT NULL,
  phone TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create menu categories table
CREATE TABLE IF NOT EXISTS public.menu_categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  restaurant_id UUID NOT NULL REFERENCES public.restaurants(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT,
  sort_order INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create menu items table
CREATE TABLE IF NOT EXISTS public.menu_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  restaurant_id UUID NOT NULL REFERENCES public.restaurants(id) ON DELETE CASCADE,
  category_id UUID REFERENCES public.menu_categories(id) ON DELETE SET NULL,
  name TEXT NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL,
  image_url TEXT,
  is_available BOOLEAN DEFAULT true,
  is_popular BOOLEAN DEFAULT false,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_restaurants_cuisine_type ON public.restaurants(cuisine_type);
CREATE INDEX IF NOT EXISTS idx_restaurants_is_featured ON public.restaurants(is_featured);
CREATE INDEX IF NOT EXISTS idx_restaurants_is_active ON public.restaurants(is_active);
CREATE INDEX IF NOT EXISTS idx_menu_categories_restaurant_id ON public.menu_categories(restaurant_id);
CREATE INDEX IF NOT EXISTS idx_menu_items_restaurant_id ON public.menu_items(restaurant_id);
CREATE INDEX IF NOT EXISTS idx_menu_items_category_id ON public.menu_items(category_id);

-- Enable Row Level Security (RLS) for public read access
ALTER TABLE public.restaurants ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.menu_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.menu_items ENABLE ROW LEVEL SECURITY;

-- Create policies for public read access (restaurants are publicly viewable)
CREATE POLICY "restaurants_public_read" ON public.restaurants FOR SELECT USING (is_active = true);
CREATE POLICY "menu_categories_public_read" ON public.menu_categories FOR SELECT USING (is_active = true);
CREATE POLICY "menu_items_public_read" ON public.menu_items FOR SELECT USING (is_available = true);

-- Insert sample restaurants data
INSERT INTO public.restaurants (name, description, image_url, cuisine_type, rating, delivery_time_min, delivery_time_max, delivery_fee, minimum_order, is_featured, address, phone) VALUES
('Bella Vista Italian', 'Authentic Italian cuisine with fresh pasta and wood-fired pizzas', '/placeholder.svg?height=300&width=400', 'Italian', 4.8, 25, 35, 2.99, 15.00, true, '123 Columbus Ave, San Francisco, CA 94133', '(415) 555-0123'),
('Dragon Palace', 'Traditional Chinese dishes with modern presentation', '/placeholder.svg?height=300&width=400', 'Chinese', 4.6, 30, 40, 1.99, 20.00, true, '456 Grant Ave, San Francisco, CA 94108', '(415) 555-0456'),
('Taco Libre', 'Fresh Mexican street food and authentic tacos', '/placeholder.svg?height=300&width=400', 'Mexican', 4.7, 20, 30, 1.49, 12.00, true, '789 Mission St, San Francisco, CA 94103', '(415) 555-0789'),
('Sakura Sushi', 'Premium sushi and Japanese cuisine', '/placeholder.svg?height=300&width=400', 'Japanese', 4.9, 35, 45, 3.99, 25.00, true, '321 Fillmore St, San Francisco, CA 94117', '(415) 555-0321'),
('The Burger Joint', 'Gourmet burgers made with locally sourced ingredients', '/placeholder.svg?height=300&width=400', 'American', 4.5, 15, 25, 2.49, 10.00, true, '654 Valencia St, San Francisco, CA 94110', '(415) 555-0654'),
('Spice Route', 'Aromatic Indian curries and tandoor specialties', '/placeholder.svg?height=300&width=400', 'Indian', 4.4, 40, 50, 2.99, 18.00, false, '987 Geary Blvd, San Francisco, CA 94109', '(415) 555-0987'),
('Le Petit Bistro', 'Classic French cuisine in an intimate setting', '/placeholder.svg?height=300&width=400', 'French', 4.6, 45, 55, 4.99, 30.00, false, '147 Union St, San Francisco, CA 94133', '(415) 555-0147'),
('Mediterranean Delight', 'Fresh Mediterranean dishes with healthy options', '/placeholder.svg?height=300&width=400', 'Mediterranean', 4.3, 25, 35, 2.49, 16.00, false, '258 Castro St, San Francisco, CA 94114', '(415) 555-0258'),
('Seoul Kitchen', 'Authentic Korean BBQ and traditional dishes', '/placeholder.svg?height=300&width=400', 'Korean', 4.7, 30, 40, 2.99, 22.00, true, '369 Irving St, San Francisco, CA 94122', '(415) 555-0369'),
('Green Garden', 'Plant-based cuisine with fresh, organic ingredients', '/placeholder.svg?height=300&width=400', 'Vegetarian', 4.5, 20, 30, 1.99, 14.00, false, '741 Hayes St, San Francisco, CA 94102', '(415) 555-0741');
