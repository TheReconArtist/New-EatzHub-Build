-- Get restaurant IDs for menu categories
-- Insert menu categories for Bella Vista Italian
INSERT INTO public.menu_categories (restaurant_id, name, description, sort_order)
SELECT id, 'Appetizers', 'Start your meal with our delicious appetizers', 1
FROM public.restaurants WHERE name = 'Bella Vista Italian'
UNION ALL
SELECT id, 'Pasta', 'Fresh homemade pasta dishes', 2
FROM public.restaurants WHERE name = 'Bella Vista Italian'
UNION ALL
SELECT id, 'Pizza', 'Wood-fired pizzas with authentic Italian toppings', 3
FROM public.restaurants WHERE name = 'Bella Vista Italian'
UNION ALL
SELECT id, 'Desserts', 'Traditional Italian desserts', 4
FROM public.restaurants WHERE name = 'Bella Vista Italian';

-- Insert menu categories for Dragon Palace
INSERT INTO public.menu_categories (restaurant_id, name, description, sort_order)
SELECT id, 'Dim Sum', 'Traditional Chinese small plates', 1
FROM public.restaurants WHERE name = 'Dragon Palace'
UNION ALL
SELECT id, 'Stir Fry', 'Wok-fried dishes with fresh vegetables', 2
FROM public.restaurants WHERE name = 'Dragon Palace'
UNION ALL
SELECT id, 'Noodles', 'Hand-pulled noodles and rice dishes', 3
FROM public.restaurants WHERE name = 'Dragon Palace'
UNION ALL
SELECT id, 'Soups', 'Warming broths and traditional soups', 4
FROM public.restaurants WHERE name = 'Dragon Palace';

-- Insert menu categories for Taco Libre
INSERT INTO public.menu_categories (restaurant_id, name, description, sort_order)
SELECT id, 'Tacos', 'Authentic street-style tacos', 1
FROM public.restaurants WHERE name = 'Taco Libre'
UNION ALL
SELECT id, 'Burritos', 'Large flour tortillas filled with your favorites', 2
FROM public.restaurants WHERE name = 'Taco Libre'
UNION ALL
SELECT id, 'Sides', 'Perfect accompaniments to your meal', 3
FROM public.restaurants WHERE name = 'Taco Libre'
UNION ALL
SELECT id, 'Beverages', 'Refreshing drinks and traditional aguas frescas', 4
FROM public.restaurants WHERE name = 'Taco Libre';
