-- Insert sample restaurants
INSERT INTO public.restaurants (name, description, image_url, cuisine_type, rating, delivery_time_min, delivery_time_max, delivery_fee, minimum_order, is_featured, address, phone) VALUES
('Bella Vista Italian', 'Authentic Italian cuisine with fresh pasta and wood-fired pizzas', '/images/restaurants/bella-vista.jpg', 'Italian', 4.8, 25, 35, 2.99, 15.00, true, '123 Columbus Ave, San Francisco, CA 94133', '(415) 555-0123'),
('Dragon Palace', 'Traditional Chinese dishes with modern presentation', '/images/restaurants/dragon-palace.jpg', 'Chinese', 4.6, 30, 40, 1.99, 20.00, true, '456 Grant Ave, San Francisco, CA 94108', '(415) 555-0456'),
('Taco Libre', 'Fresh Mexican street food and authentic tacos', '/images/restaurants/taco-libre.jpg', 'Mexican', 4.7, 20, 30, 1.49, 12.00, true, '789 Mission St, San Francisco, CA 94103', '(415) 555-0789'),
('Sakura Sushi', 'Premium sushi and Japanese cuisine', '/images/restaurants/sakura-sushi.jpg', 'Japanese', 4.9, 35, 45, 3.99, 25.00, true, '321 Fillmore St, San Francisco, CA 94117', '(415) 555-0321'),
('The Burger Joint', 'Gourmet burgers made with locally sourced ingredients', '/images/restaurants/burger-joint.jpg', 'American', 4.5, 15, 25, 2.49, 10.00, true, '654 Valencia St, San Francisco, CA 94110', '(415) 555-0654'),
('Spice Route', 'Aromatic Indian curries and tandoor specialties', '/images/restaurants/spice-route.jpg', 'Indian', 4.4, 40, 50, 2.99, 18.00, false, '987 Geary Blvd, San Francisco, CA 94109', '(415) 555-0987'),
('Le Petit Bistro', 'Classic French cuisine in an intimate setting', '/images/restaurants/petit-bistro.jpg', 'French', 4.6, 45, 55, 4.99, 30.00, false, '147 Union St, San Francisco, CA 94133', '(415) 555-0147'),
('Mediterranean Delight', 'Fresh Mediterranean dishes with healthy options', '/images/restaurants/mediterranean-delight.jpg', 'Mediterranean', 4.3, 25, 35, 2.49, 16.00, false, '258 Castro St, San Francisco, CA 94114', '(415) 555-0258'),
('Seoul Kitchen', 'Authentic Korean BBQ and traditional dishes', '/images/restaurants/seoul-kitchen.jpg', 'Korean', 4.7, 30, 40, 2.99, 22.00, true, '369 Irving St, San Francisco, CA 94122', '(415) 555-0369'),
('Green Garden', 'Plant-based cuisine with fresh, organic ingredients', '/images/restaurants/green-garden.jpg', 'Vegetarian', 4.5, 20, 30, 1.99, 14.00, false, '741 Hayes St, San Francisco, CA 94102', '(415) 555-0741');
