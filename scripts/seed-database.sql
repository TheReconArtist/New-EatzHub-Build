-- Create cities
INSERT INTO cities (id, name, slug, region) VALUES
('city_sf', 'San Francisco', 'san-francisco', 'California'),
('city_ny', 'New York', 'new-york', 'New York'),
('city_la', 'Los Angeles', 'los-angeles', 'California');

-- Create cuisines
INSERT INTO cuisines (id, name, slug) VALUES
('cuisine_italian', 'Italian', 'italian'),
('cuisine_chinese', 'Chinese', 'chinese'),
('cuisine_mexican', 'Mexican', 'mexican'),
('cuisine_indian', 'Indian', 'indian'),
('cuisine_thai', 'Thai', 'thai'),
('cuisine_japanese', 'Japanese', 'japanese'),
('cuisine_american', 'American', 'american'),
('cuisine_mediterranean', 'Mediterranean', 'mediterranean'),
('cuisine_vietnamese', 'Vietnamese', 'vietnamese'),
('cuisine_korean', 'Korean', 'korean');

-- Create restaurants in San Francisco
INSERT INTO restaurants (id, name, slug, "cityId", rating, "priceTier", "coverImage", "etaMin", "etaMax", "deliveryFeeCents", "isOpen", address, lat, lng, phone) VALUES
('rest_tonys_pizza', 'Tony''s Authentic Pizza', 'tonys-pizza', 'city_sf', 4.8, 2, '/placeholder.svg?height=300&width=400', 20, 35, 199, true, '123 Mission St, San Francisco, CA', 37.7749, -122.4194, '(415) 555-0123'),
('rest_golden_dragon', 'Golden Dragon', 'golden-dragon', 'city_sf', 4.6, 2, '/placeholder.svg?height=300&width=400', 25, 40, 299, true, '456 Grant Ave, San Francisco, CA', 37.7849, -122.4094, '(415) 555-0456'),
('rest_taco_libre', 'Taco Libre', 'taco-libre', 'city_sf', 4.7, 1, '/placeholder.svg?height=300&width=400', 15, 25, 0, true, '789 Valencia St, San Francisco, CA', 37.7649, -122.4294, '(415) 555-0789'),
('rest_spice_palace', 'Spice Palace', 'spice-palace', 'city_sf', 4.5, 2, '/placeholder.svg?height=300&width=400', 30, 45, 249, true, '321 Geary Blvd, San Francisco, CA', 37.7879, -122.4089, '(415) 555-0321'),
('rest_thai_garden', 'Thai Garden', 'thai-garden', 'city_sf', 4.9, 2, '/placeholder.svg?height=300&width=400', 20, 30, 199, true, '654 Irving St, San Francisco, CA', 37.7639, -122.4639, '(415) 555-0654'),
('rest_sakura_sushi', 'Sakura Sushi', 'sakura-sushi', 'city_sf', 4.8, 3, '/placeholder.svg?height=300&width=400', 25, 35, 299, true, '987 Fillmore St, San Francisco, CA', 37.7849, -122.4319, '(415) 555-0987'),
('rest_burger_barn', 'The Burger Barn', 'burger-barn', 'city_sf', 4.4, 2, '/placeholder.svg?height=300&width=400', 15, 25, 149, true, '147 Castro St, San Francisco, CA', 37.7609, -122.4349, '(415) 555-0147'),
('rest_olive_grove', 'Olive Grove Mediterranean', 'olive-grove', 'city_sf', 4.7, 3, '/placeholder.svg?height=300&width=400', 30, 40, 349, true, '258 Union St, San Francisco, CA', 37.7999, -122.4099, '(415) 555-0258');

-- Link restaurants to cuisines
INSERT INTO "restaurant_cuisines" ("restaurantId", "cuisineId") VALUES
('rest_tonys_pizza', 'cuisine_italian'),
('rest_golden_dragon', 'cuisine_chinese'),
('rest_taco_libre', 'cuisine_mexican'),
('rest_spice_palace', 'cuisine_indian'),
('rest_thai_garden', 'cuisine_thai'),
('rest_sakura_sushi', 'cuisine_japanese'),
('rest_burger_barn', 'cuisine_american'),
('rest_olive_grove', 'cuisine_mediterranean');

-- Create menu categories for Tony's Pizza
INSERT INTO "menu_categories" (id, "restaurantId", name, "sortOrder") VALUES
('cat_tonys_appetizers', 'rest_tonys_pizza', 'Appetizers', 1),
('cat_tonys_pizzas', 'rest_tonys_pizza', 'Pizzas', 2),
('cat_tonys_pasta', 'rest_tonys_pizza', 'Pasta', 3),
('cat_tonys_desserts', 'rest_tonys_pizza', 'Desserts', 4);

-- Create menu items for Tony's Pizza
INSERT INTO "menu_items" (id, "restaurantId", "categoryId", name, description, "priceCents", "photoUrl", "isAvailable", calories) VALUES
('item_garlic_bread', 'rest_tonys_pizza', 'cat_tonys_appetizers', 'Garlic Bread', 'Fresh baked bread with garlic butter and herbs', 899, '/placeholder.svg?height=200&width=200', true, 320),
('item_margherita', 'rest_tonys_pizza', 'cat_tonys_pizzas', 'Margherita Pizza', 'Classic pizza with fresh mozzarella, tomato sauce, and basil', 1899, '/placeholder.svg?height=200&width=200', true, 680),
('item_pepperoni', 'rest_tonys_pizza', 'cat_tonys_pizzas', 'Pepperoni Pizza', 'Traditional pepperoni with mozzarella and tomato sauce', 2199, '/placeholder.svg?height=200&width=200', true, 720),
('item_spaghetti', 'rest_tonys_pizza', 'cat_tonys_pasta', 'Spaghetti Carbonara', 'Creamy pasta with pancetta, eggs, and parmesan', 1699, '/placeholder.svg?height=200&width=200', true, 580),
('item_tiramisu', 'rest_tonys_pizza', 'cat_tonys_desserts', 'Tiramisu', 'Classic Italian dessert with coffee and mascarpone', 799, '/placeholder.svg?height=200&width=200', true, 450);

-- Create menu categories for Golden Dragon
INSERT INTO "menu_categories" (id, "restaurantId", name, "sortOrder") VALUES
('cat_dragon_dim_sum', 'rest_golden_dragon', 'Dim Sum', 1),
('cat_dragon_entrees', 'rest_golden_dragon', 'Main Entrees', 2),
('cat_dragon_noodles', 'rest_golden_dragon', 'Noodles & Rice', 3);

-- Create menu items for Golden Dragon
INSERT INTO "menu_items" (id, "restaurantId", "categoryId", name, description, "priceCents", "photoUrl", "isAvailable", calories) VALUES
('item_har_gow', 'rest_golden_dragon', 'cat_dragon_dim_sum', 'Har Gow (Shrimp Dumplings)', 'Steamed shrimp dumplings with translucent wrapper', 899, '/placeholder.svg?height=200&width=200', true, 180),
('item_orange_chicken', 'rest_golden_dragon', 'cat_dragon_entrees', 'Orange Chicken', 'Crispy chicken in sweet and tangy orange sauce', 1599, '/placeholder.svg?height=200&width=200', true, 520),
('item_lo_mein', 'rest_golden_dragon', 'cat_dragon_noodles', 'Chicken Lo Mein', 'Soft noodles stir-fried with chicken and vegetables', 1399, '/placeholder.svg?height=200&width=200', true, 480);

-- Create sample users
INSERT INTO users (id, name, email, role, "hashedPassword") VALUES
('user_john', 'John Doe', 'john@example.com', 'CUSTOMER', '$2a$10$example_hashed_password'),
('user_jane', 'Jane Smith', 'jane@example.com', 'CUSTOMER', '$2a$10$example_hashed_password');
