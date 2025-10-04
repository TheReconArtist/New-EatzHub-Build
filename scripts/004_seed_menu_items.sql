-- Insert menu items for Bella Vista Italian
WITH bella_vista AS (SELECT id FROM public.restaurants WHERE name = 'Bella Vista Italian'),
     appetizers AS (SELECT id FROM public.menu_categories WHERE name = 'Appetizers' AND restaurant_id = (SELECT id FROM bella_vista)),
     pasta AS (SELECT id FROM public.menu_categories WHERE name = 'Pasta' AND restaurant_id = (SELECT id FROM bella_vista)),
     pizza AS (SELECT id FROM public.menu_categories WHERE name = 'Pizza' AND restaurant_id = (SELECT id FROM bella_vista)),
     desserts AS (SELECT id FROM public.menu_categories WHERE name = 'Desserts' AND restaurant_id = (SELECT id FROM bella_vista))

INSERT INTO public.menu_items (restaurant_id, category_id, name, description, price, is_popular, sort_order) VALUES
-- Appetizers
((SELECT id FROM bella_vista), (SELECT id FROM appetizers), 'Bruschetta Trio', 'Three varieties of our signature bruschetta with fresh tomatoes, basil, and mozzarella', 12.99, true, 1),
((SELECT id FROM bella_vista), (SELECT id FROM appetizers), 'Antipasto Platter', 'Selection of cured meats, cheeses, olives, and marinated vegetables', 18.99, false, 2),
((SELECT id FROM bella_vista), (SELECT id FROM appetizers), 'Calamari Fritti', 'Crispy fried squid rings with marinara sauce', 14.99, true, 3),

-- Pasta
((SELECT id FROM bella_vista), (SELECT id FROM pasta), 'Spaghetti Carbonara', 'Classic Roman pasta with eggs, pancetta, and Parmigiano-Reggiano', 19.99, true, 1),
((SELECT id FROM bella_vista), (SELECT id FROM pasta), 'Fettuccine Alfredo', 'Rich and creamy pasta with butter and Parmesan cheese', 17.99, false, 2),
((SELECT id FROM bella_vista), (SELECT id FROM pasta), 'Penne Arrabbiata', 'Spicy tomato sauce with garlic, red peppers, and fresh herbs', 16.99, false, 3),

-- Pizza
((SELECT id FROM bella_vista), (SELECT id FROM pizza), 'Margherita', 'San Marzano tomatoes, fresh mozzarella, and basil', 16.99, true, 1),
((SELECT id FROM bella_vista), (SELECT id FROM pizza), 'Pepperoni', 'Classic pepperoni with mozzarella and tomato sauce', 18.99, true, 2),
((SELECT id FROM bella_vista), (SELECT id FROM pizza), 'Quattro Stagioni', 'Four seasons pizza with artichokes, mushrooms, ham, and olives', 22.99, false, 3),

-- Desserts
((SELECT id FROM bella_vista), (SELECT id FROM desserts), 'Tiramisu', 'Classic Italian dessert with coffee-soaked ladyfingers and mascarpone', 8.99, true, 1),
((SELECT id FROM bella_vista), (SELECT id FROM desserts), 'Panna Cotta', 'Silky vanilla custard with berry compote', 7.99, false, 2);

-- Insert menu items for Dragon Palace
WITH dragon_palace AS (SELECT id FROM public.restaurants WHERE name = 'Dragon Palace'),
     dim_sum AS (SELECT id FROM public.menu_categories WHERE name = 'Dim Sum' AND restaurant_id = (SELECT id FROM dragon_palace)),
     stir_fry AS (SELECT id FROM public.menu_categories WHERE name = 'Stir Fry' AND restaurant_id = (SELECT id FROM dragon_palace)),
     noodles AS (SELECT id FROM public.menu_categories WHERE name = 'Noodles' AND restaurant_id = (SELECT id FROM dragon_palace))

INSERT INTO public.menu_items (restaurant_id, category_id, name, description, price, is_popular, sort_order) VALUES
-- Dim Sum
((SELECT id FROM dragon_palace), (SELECT id FROM dim_sum), 'Har Gow', 'Steamed shrimp dumplings with translucent wrapper', 8.99, true, 1),
((SELECT id FROM dragon_palace), (SELECT id FROM dim_sum), 'Siu Mai', 'Pork and shrimp dumplings topped with crab roe', 7.99, true, 2),
((SELECT id FROM dragon_palace), (SELECT id FROM dim_sum), 'Char Siu Bao', 'Fluffy steamed buns filled with BBQ pork', 9.99, false, 3),

-- Stir Fry
((SELECT id FROM dragon_palace), (SELECT id FROM stir_fry), 'Kung Pao Chicken', 'Diced chicken with peanuts and dried chilies in savory sauce', 16.99, true, 1),
((SELECT id FROM dragon_palace), (SELECT id FROM stir_fry), 'Sweet and Sour Pork', 'Crispy pork with bell peppers and pineapple', 15.99, false, 2),
((SELECT id FROM dragon_palace), (SELECT id FROM stir_fry), 'Mapo Tofu', 'Silky tofu in spicy Sichuan sauce with ground pork', 14.99, true, 3),

-- Noodles
((SELECT id FROM dragon_palace), (SELECT id FROM noodles), 'Dan Dan Noodles', 'Sichuan noodles with spicy sesame sauce and ground pork', 13.99, true, 1),
((SELECT id FROM dragon_palace), (SELECT id FROM noodles), 'Beef Lo Mein', 'Soft noodles stir-fried with tender beef and vegetables', 15.99, false, 2),
((SELECT id FROM dragon_palace), (SELECT id FROM noodles), 'Fried Rice', 'Wok-fried rice with eggs, vegetables, and your choice of protein', 12.99, false, 3);

-- Insert menu items for Taco Libre
WITH taco_libre AS (SELECT id FROM public.restaurants WHERE name = 'Taco Libre'),
     tacos AS (SELECT id FROM public.menu_categories WHERE name = 'Tacos' AND restaurant_id = (SELECT id FROM taco_libre)),
     burritos AS (SELECT id FROM public.menu_categories WHERE name = 'Burritos' AND restaurant_id = (SELECT id FROM taco_libre)),
     sides AS (SELECT id FROM public.menu_categories WHERE name = 'Sides' AND restaurant_id = (SELECT id FROM taco_libre))

INSERT INTO public.menu_items (restaurant_id, category_id, name, description, price, is_popular, sort_order) VALUES
-- Tacos
((SELECT id FROM taco_libre), (SELECT id FROM tacos), 'Carnitas Taco', 'Slow-cooked pork with onions, cilantro, and salsa verde', 3.99, true, 1),
((SELECT id FROM taco_libre), (SELECT id FROM tacos), 'Carne Asada Taco', 'Grilled steak with pico de gallo and guacamole', 4.49, true, 2),
((SELECT id FROM taco_libre), (SELECT id FROM tacos), 'Fish Taco', 'Beer-battered fish with cabbage slaw and chipotle crema', 4.99, false, 3),

-- Burritos
((SELECT id FROM taco_libre), (SELECT id FROM burritos), 'California Burrito', 'Carne asada, french fries, cheese, and guacamole', 12.99, true, 1),
((SELECT id FROM taco_libre), (SELECT id FROM burritos), 'Bean and Rice Burrito', 'Black beans, cilantro rice, cheese, and salsa', 9.99, false, 2),
((SELECT id FROM taco_libre), (SELECT id FROM burritos), 'Chicken Burrito', 'Grilled chicken with rice, beans, and fresh salsa', 11.99, false, 3),

-- Sides
((SELECT id FROM taco_libre), (SELECT id FROM sides), 'Guacamole and Chips', 'Fresh avocado dip with crispy tortilla chips', 7.99, true, 1),
((SELECT id FROM taco_libre), (SELECT id FROM sides), 'Elote', 'Mexican street corn with mayo, cheese, and chili powder', 5.99, false, 2),
((SELECT id FROM taco_libre), (SELECT id FROM sides), 'Churros', 'Crispy fried dough with cinnamon sugar and chocolate sauce', 6.99, true, 3);
