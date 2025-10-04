-- Seed admin user (password: admin123 - hashed with bcrypt)
INSERT INTO admin_users (email, password_hash, full_name, role)
VALUES ('admin@eatzhub.com', '$2a$10$rKZLvXZnJQQJ5K5K5K5K5uO5K5K5K5K5K5K5K5K5K5K5K5K5K5K5K', 'Admin Admin', 'super_admin')
ON CONFLICT (email) DO NOTHING;

-- Seed sample restaurants
INSERT INTO restaurants (name, slug, description, address, cuisine_type, rating, total_reviews, commission_rate, status)
VALUES 
  ('Taco Libre', 'taco-libre', 'Authentic Mexican tacos and burritos', '123 Main St, San Francisco, CA', 'Mexican', 4.5, 120, 12.0, 'active'),
  ('Pizza Palace', 'pizza-palace', 'New York style pizza', '456 Market St, San Francisco, CA', 'Italian', 4.7, 200, 15.0, 'active'),
  ('Sushi Express', 'sushi-express', 'Fresh sushi and Japanese cuisine', '789 Mission St, San Francisco, CA', 'Japanese', 4.8, 150, 14.0, 'active'),
  ('Burger Barn', 'burger-barn', 'Gourmet burgers and fries', '321 Valencia St, San Francisco, CA', 'American', 4.3, 90, 12.0, 'active'),
  ('Thai Spice', 'thai-spice', 'Authentic Thai food', '654 Folsom St, San Francisco, CA', 'Thai', 4.6, 110, 13.0, 'active')
ON CONFLICT (slug) DO NOTHING;

-- Seed sample customers
INSERT INTO customers (user_id, full_name, email, phone, total_orders, total_spent)
VALUES 
  (gen_random_uuid(), 'John Doe', 'john@example.com', '555-0101', 15, 450.00),
  (gen_random_uuid(), 'Jane Smith', 'jane@example.com', '555-0102', 22, 680.00),
  (gen_random_uuid(), 'Bob Johnson', 'bob@example.com', '555-0103', 8, 240.00),
  (gen_random_uuid(), 'Alice Williams', 'alice@example.com', '555-0104', 30, 920.00),
  (gen_random_uuid(), 'Charlie Brown', 'charlie@example.com', '555-0105', 12, 360.00)
ON CONFLICT (email) DO NOTHING;

-- Seed sample drivers
INSERT INTO drivers (user_id, full_name, email, phone, vehicle_type, vehicle_plate, status, rating, total_deliveries)
VALUES 
  (gen_random_uuid(), 'Mike Driver', 'mike@eatzhub.com', '555-0201', 'Car', 'ABC123', 'online', 4.8, 450),
  (gen_random_uuid(), 'Sarah Delivery', 'sarah@eatzhub.com', '555-0202', 'Bike', 'XYZ789', 'online', 4.9, 380),
  (gen_random_uuid(), 'Tom Courier', 'tom@eatzhub.com', '555-0203', 'Scooter', 'DEF456', 'busy', 4.7, 520),
  (gen_random_uuid(), 'Lisa Transport', 'lisa@eatzhub.com', '555-0204', 'Car', 'GHI789', 'offline', 4.6, 290),
  (gen_random_uuid(), 'David Fast', 'david@eatzhub.com', '555-0205', 'Bike', 'JKL012', 'online', 4.9, 610)
ON CONFLICT (email) DO NOTHING;

-- Seed sample orders
INSERT INTO orders (order_number, customer_id, restaurant_id, status, subtotal, delivery_fee, service_fee, tax, total, payment_method, payment_status, delivery_address)
SELECT 
  'ORD-' || LPAD((ROW_NUMBER() OVER())::TEXT, 6, '0'),
  c.id,
  r.id,
  CASE (RANDOM() * 5)::INT
    WHEN 0 THEN 'pending'
    WHEN 1 THEN 'confirmed'
    WHEN 2 THEN 'preparing'
    WHEN 3 THEN 'ready'
    WHEN 4 THEN 'delivering'
    ELSE 'delivered'
  END,
  (RANDOM() * 50 + 20)::DECIMAL(10,2),
  2.99,
  1.99,
  (RANDOM() * 5 + 2)::DECIMAL(10,2),
  (RANDOM() * 60 + 30)::DECIMAL(10,2),
  'card',
  'completed',
  '123 Customer St, San Francisco, CA'
FROM customers c
CROSS JOIN restaurants r
LIMIT 30;

-- Seed platform metrics for last 30 days
INSERT INTO platform_metrics (metric_date, total_orders, total_revenue, delivery_fees, service_fees, commission_fees, total_views, active_restaurants, active_drivers, active_customers)
SELECT 
  CURRENT_DATE - (n || ' days')::INTERVAL,
  (RANDOM() * 20 + 10)::INT,
  (RANDOM() * 500 + 200)::DECIMAL(10,2),
  (RANDOM() * 50 + 20)::DECIMAL(10,2),
  (RANDOM() * 30 + 10)::DECIMAL(10,2),
  (RANDOM() * 80 + 40)::DECIMAL(10,2),
  (RANDOM() * 5000 + 2000)::INT,
  (RANDOM() * 5 + 15)::INT,
  (RANDOM() * 3 + 3)::INT,
  (RANDOM() * 50 + 100)::INT
FROM generate_series(0, 29) n
ON CONFLICT (metric_date) DO NOTHING;
