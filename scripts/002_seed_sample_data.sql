-- Insert sample restaurants
INSERT INTO public.restaurants (name, description, image_url, cuisine_type, rating, delivery_time_min, delivery_time_max, delivery_fee, minimum_order, is_featured, address, phone) VALUES
('Bella Italia', 'Authentic Italian cuisine with fresh ingredients and traditional recipes', '/placeholder.svg?height=200&width=300', 'Italian', 4.5, 25, 35, 2.99, 20.00, true, '123 Main St, Downtown', '(555) 123-4567'),
('Dragon Palace', 'Traditional Chinese dishes with modern presentation', '/placeholder.svg?height=200&width=300', 'Chinese', 4.3, 30, 40, 3.49, 18.00, true, '456 Oak Ave, Chinatown', '(555) 234-5678'),
('Taco Fiesta', 'Fresh Mexican street food and authentic flavors', '/placeholder.svg?height=200&width=300', 'Mexican', 4.7, 15, 25, 1.99, 12.00, true, '789 Pine St, Mission District', '(555) 345-6789'),
('Burger Junction', 'Gourmet burgers made with premium ingredients', '/placeholder.svg?height=200&width=300', 'American', 4.2, 20, 30, 2.49, 15.00, false, '321 Elm St, Food District', '(555) 456-7890'),
('Sushi Zen', 'Fresh sushi and Japanese cuisine in a serene atmosphere', '/placeholder.svg?height=200&width=300', 'Japanese', 4.6, 35, 45, 3.99, 25.00, true, '654 Bamboo Ln, Little Tokyo', '(555) 567-8901'),
('Mediterranean Breeze', 'Healthy Mediterranean dishes with fresh herbs and olive oil', '/placeholder.svg?height=200&width=300', 'Mediterranean', 4.4, 25, 35, 2.99, 18.00, false, '987 Sunset Blvd, Coastal Area', '(555) 678-9012');

-- Get restaurant IDs for menu items (using the first few restaurants)
DO $$
DECLARE
    bella_id UUID;
    dragon_id UUID;
    taco_id UUID;
BEGIN
    SELECT id INTO bella_id FROM public.restaurants WHERE name = 'Bella Italia' LIMIT 1;
    SELECT id INTO dragon_id FROM public.restaurants WHERE name = 'Dragon Palace' LIMIT 1;
    SELECT id INTO taco_id FROM public.restaurants WHERE name = 'Taco Fiesta' LIMIT 1;

    -- Insert menu categories for Bella Italia
    INSERT INTO public.menu_categories (restaurant_id, name, description, sort_order) VALUES
    (bella_id, 'Appetizers', 'Start your meal with our delicious appetizers', 1),
    (bella_id, 'Pasta', 'Fresh homemade pasta dishes', 2),
    (bella_id, 'Pizza', 'Wood-fired pizzas with authentic toppings', 3),
    (bella_id, 'Desserts', 'Traditional Italian desserts', 4);

    -- Insert menu items for Bella Italia
    INSERT INTO public.menu_items (restaurant_id, name, description, price, image_url, is_popular) VALUES
    (bella_id, 'Bruschetta Trio', 'Three varieties of our signature bruschetta', 12.99, '/placeholder.svg?height=150&width=200', true),
    (bella_id, 'Spaghetti Carbonara', 'Classic Roman pasta with eggs, cheese, and pancetta', 18.99, '/placeholder.svg?height=150&width=200', true),
    (bella_id, 'Margherita Pizza', 'Fresh mozzarella, tomatoes, and basil', 16.99, '/placeholder.svg?height=150&width=200', false),
    (bella_id, 'Tiramisu', 'Traditional Italian coffee-flavored dessert', 8.99, '/placeholder.svg?height=150&width=200', false);

    -- Insert menu categories for Dragon Palace
    INSERT INTO public.menu_categories (restaurant_id, name, description, sort_order) VALUES
    (dragon_id, 'Dim Sum', 'Traditional steamed and fried dumplings', 1),
    (dragon_id, 'Stir Fry', 'Wok-tossed dishes with fresh vegetables', 2),
    (dragon_id, 'Noodles', 'Hand-pulled noodles and rice dishes', 3);

    -- Insert menu items for Dragon Palace
    INSERT INTO public.menu_items (restaurant_id, name, description, price, image_url, is_popular) VALUES
    (dragon_id, 'Pork Dumplings', 'Steamed dumplings with seasoned pork filling', 9.99, '/placeholder.svg?height=150&width=200', true),
    (dragon_id, 'Kung Pao Chicken', 'Spicy stir-fried chicken with peanuts', 15.99, '/placeholder.svg?height=150&width=200', true),
    (dragon_id, 'Beef Lo Mein', 'Soft noodles with tender beef and vegetables', 14.99, '/placeholder.svg?height=150&width=200', false);

    -- Insert menu categories for Taco Fiesta
    INSERT INTO public.menu_categories (restaurant_id, name, description, sort_order) VALUES
    (taco_id, 'Tacos', 'Authentic street-style tacos', 1),
    (taco_id, 'Burritos', 'Large flour tortillas filled with your favorites', 2),
    (taco_id, 'Sides', 'Perfect accompaniments to your meal', 3);

    -- Insert menu items for Taco Fiesta
    INSERT INTO public.menu_items (restaurant_id, name, description, price, image_url, is_popular) VALUES
    (taco_id, 'Carnitas Tacos', 'Slow-cooked pork with onions and cilantro (3 tacos)', 11.99, '/placeholder.svg?height=150&width=200', true),
    (taco_id, 'California Burrito', 'Carne asada, fries, cheese, and guacamole', 13.99, '/placeholder.svg?height=150&width=200', true),
    (taco_id, 'Guacamole & Chips', 'Fresh avocado dip with crispy tortilla chips', 7.99, '/placeholder.svg?height=150&width=200', false);
END $$;
