import os
import psycopg2
from psycopg2.extras import RealDictCursor

def setup_database():
    """Set up the EatzHub database with tables and sample data"""
    
    # Get database URL from environment
    database_url = os.getenv('POSTGRES_URL')
    if not database_url:
        print("Error: POSTGRES_URL environment variable not found")
        return False
    
    try:
        # Connect to database
        conn = psycopg2.connect(database_url)
        cur = conn.cursor(cursor_factory=RealDictCursor)
        
        print("Connected to database successfully")
        
        # Create restaurants table
        cur.execute("""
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
        """)
        print("Created restaurants table")
        
        # Create menu categories table
        cur.execute("""
            CREATE TABLE IF NOT EXISTS public.menu_categories (
                id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
                restaurant_id UUID NOT NULL REFERENCES public.restaurants(id) ON DELETE CASCADE,
                name TEXT NOT NULL,
                description TEXT,
                sort_order INTEGER DEFAULT 0,
                is_active BOOLEAN DEFAULT true,
                created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
            );
        """)
        print("Created menu_categories table")
        
        # Create menu items table
        cur.execute("""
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
        """)
        print("Created menu_items table")
        
        # Create indexes
        indexes = [
            "CREATE INDEX IF NOT EXISTS idx_restaurants_cuisine_type ON public.restaurants(cuisine_type);",
            "CREATE INDEX IF NOT EXISTS idx_restaurants_is_featured ON public.restaurants(is_featured);",
            "CREATE INDEX IF NOT EXISTS idx_restaurants_is_active ON public.restaurants(is_active);",
            "CREATE INDEX IF NOT EXISTS idx_menu_categories_restaurant_id ON public.menu_categories(restaurant_id);",
            "CREATE INDEX IF NOT EXISTS idx_menu_items_restaurant_id ON public.menu_items(restaurant_id);",
            "CREATE INDEX IF NOT EXISTS idx_menu_items_category_id ON public.menu_items(category_id);"
        ]
        
        for index_sql in indexes:
            cur.execute(index_sql)
        print("Created indexes")
        
        # Enable RLS
        cur.execute("ALTER TABLE public.restaurants ENABLE ROW LEVEL SECURITY;")
        cur.execute("ALTER TABLE public.menu_categories ENABLE ROW LEVEL SECURITY;")
        cur.execute("ALTER TABLE public.menu_items ENABLE ROW LEVEL SECURITY;")
        print("Enabled Row Level Security")
        
        # Create RLS policies
        policies = [
            'CREATE POLICY "restaurants_public_read" ON public.restaurants FOR SELECT USING (is_active = true);',
            'CREATE POLICY "menu_categories_public_read" ON public.menu_categories FOR SELECT USING (is_active = true);',
            'CREATE POLICY "menu_items_public_read" ON public.menu_items FOR SELECT USING (is_available = true);'
        ]
        
        for policy_sql in policies:
            try:
                cur.execute(policy_sql)
            except psycopg2.errors.DuplicateObject:
                # Policy already exists, skip
                pass
        print("Created RLS policies")
        
        # Check if restaurants already exist
        cur.execute("SELECT COUNT(*) FROM public.restaurants;")
        count = cur.fetchone()['count']
        
        if count == 0:
            # Insert sample restaurants
            restaurants_data = [
                ('Bella Vista Italian', 'Authentic Italian cuisine with fresh pasta and wood-fired pizzas', '/placeholder.svg?height=300&width=400', 'Italian', 4.8, 25, 35, 2.99, 15.00, True, '123 Columbus Ave, San Francisco, CA 94133', '(415) 555-0123'),
                ('Dragon Palace', 'Traditional Chinese dishes with modern presentation', '/placeholder.svg?height=300&width=400', 'Chinese', 4.6, 30, 40, 1.99, 20.00, True, '456 Grant Ave, San Francisco, CA 94108', '(415) 555-0456'),
                ('Taco Libre', 'Fresh Mexican street food and authentic tacos', '/placeholder.svg?height=300&width=400', 'Mexican', 4.7, 20, 30, 1.49, 12.00, True, '789 Mission St, San Francisco, CA 94103', '(415) 555-0789'),
                ('Sakura Sushi', 'Premium sushi and Japanese cuisine', '/placeholder.svg?height=300&width=400', 'Japanese', 4.9, 35, 45, 3.99, 25.00, True, '321 Fillmore St, San Francisco, CA 94117', '(415) 555-0321'),
                ('The Burger Joint', 'Gourmet burgers made with locally sourced ingredients', '/placeholder.svg?height=300&width=400', 'American', 4.5, 15, 25, 2.49, 10.00, True, '654 Valencia St, San Francisco, CA 94110', '(415) 555-0654'),
                ('Spice Route', 'Aromatic Indian curries and tandoor specialties', '/placeholder.svg?height=300&width=400', 'Indian', 4.4, 40, 50, 2.99, 18.00, False, '987 Geary Blvd, San Francisco, CA 94109', '(415) 555-0987'),
                ('Le Petit Bistro', 'Classic French cuisine in an intimate setting', '/placeholder.svg?height=300&width=400', 'French', 4.6, 45, 55, 4.99, 30.00, False, '147 Union St, San Francisco, CA 94133', '(415) 555-0147'),
                ('Mediterranean Delight', 'Fresh Mediterranean dishes with healthy options', '/placeholder.svg?height=300&width=400', 'Mediterranean', 4.3, 25, 35, 2.49, 16.00, False, '258 Castro St, San Francisco, CA 94114', '(415) 555-0258'),
                ('Seoul Kitchen', 'Authentic Korean BBQ and traditional dishes', '/placeholder.svg?height=300&width=400', 'Korean', 4.7, 30, 40, 2.99, 22.00, True, '369 Irving St, San Francisco, CA 94122', '(415) 555-0369'),
                ('Green Garden', 'Plant-based cuisine with fresh, organic ingredients', '/placeholder.svg?height=300&width=400', 'Vegetarian', 4.5, 20, 30, 1.99, 14.00, False, '741 Hayes St, San Francisco, CA 94102', '(415) 555-0741')
            ]
            
            insert_sql = """
                INSERT INTO public.restaurants (name, description, image_url, cuisine_type, rating, delivery_time_min, delivery_time_max, delivery_fee, minimum_order, is_featured, address, phone)
                VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
            """
            
            cur.executemany(insert_sql, restaurants_data)
            print(f"Inserted {len(restaurants_data)} sample restaurants")
        else:
            print(f"Found {count} existing restaurants, skipping sample data insertion")
        
        # Commit all changes
        conn.commit()
        
        # Verify tables were created
        cur.execute("""
            SELECT table_name FROM information_schema.tables 
            WHERE table_schema = 'public' AND table_name IN ('restaurants', 'menu_categories', 'menu_items')
            ORDER BY table_name;
        """)
        tables = cur.fetchall()
        print(f"Created tables: {[table['table_name'] for table in tables]}")
        
        # Get restaurant count
        cur.execute("SELECT COUNT(*) FROM public.restaurants;")
        restaurant_count = cur.fetchone()['count']
        print(f"Total restaurants in database: {restaurant_count}")
        
        cur.close()
        conn.close()
        
        print("Database setup completed successfully!")
        return True
        
    except Exception as e:
        print(f"Error setting up database: {e}")
        if 'conn' in locals():
            conn.rollback()
            conn.close()
        return False

if __name__ == "__main__":
    setup_database()
