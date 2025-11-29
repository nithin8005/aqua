-- ============================================
-- PRAKRUTHI DEALER SYSTEM - SUPABASE SETUP
-- ============================================
-- Copy and paste this entire file into Supabase SQL Editor
-- Then click "Run" to create all tables and data

-- ============================================
-- 1. CREATE PRODUCTS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS products (
  id BIGSERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  category VARCHAR(100) NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  discount INTEGER NOT NULL DEFAULT 0,
  min_order INTEGER NOT NULL DEFAULT 50,
  stock INTEGER NOT NULL DEFAULT 0,
  description TEXT,
  image_url VARCHAR(500),
  active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- 2. CREATE ORDERS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS orders (
  id BIGSERIAL PRIMARY KEY,
  dealer_name VARCHAR(255) NOT NULL,
  dealer_phone VARCHAR(50) NOT NULL,
  dealer_address TEXT NOT NULL,
  total DECIMAL(10, 2) NOT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'PENDING',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- 3. CREATE DEALERS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS dealers (
  id BIGSERIAL PRIMARY KEY,
  full_name VARCHAR(255) NOT NULL,
  email VARCHAR(255),
  phone VARCHAR(50) NOT NULL,
  password VARCHAR(255) NOT NULL,
  approved BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(email),
  UNIQUE(phone)
);

-- Create index for faster lookups
CREATE INDEX IF NOT EXISTS idx_dealers_email ON dealers(email);
CREATE INDEX IF NOT EXISTS idx_dealers_phone ON dealers(phone);

-- ============================================
-- 4. CREATE DEALER REQUESTS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS dealer_requests (
  id BIGSERIAL PRIMARY KEY,
  type VARCHAR(50) NOT NULL DEFAULT 'signup',
  full_name VARCHAR(255),
  email VARCHAR(255),
  phone VARCHAR(50),
  identifier VARCHAR(255),
  message TEXT,
  status VARCHAR(20) NOT NULL DEFAULT 'pending',
  note TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create index for faster lookups
CREATE INDEX IF NOT EXISTS idx_dealer_requests_status ON dealer_requests(status);
CREATE INDEX IF NOT EXISTS idx_dealer_requests_email ON dealer_requests(email);
CREATE INDEX IF NOT EXISTS idx_dealer_requests_phone ON dealer_requests(phone);

-- ============================================
-- 5. CREATE NOTIFICATIONS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS notifications (
  id BIGSERIAL PRIMARY KEY,
  type VARCHAR(50) NOT NULL,
  message TEXT NOT NULL,
  dealer_phone VARCHAR(50),
  order_id BIGINT,
  read BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create index for faster lookups
CREATE INDEX IF NOT EXISTS idx_notifications_dealer_phone ON notifications(dealer_phone);
CREATE INDEX IF NOT EXISTS idx_notifications_read ON notifications(read);
CREATE INDEX IF NOT EXISTS idx_notifications_created_at ON notifications(created_at DESC);

-- ============================================
-- 6. CREATE ORDER ITEMS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS order_items (
  id BIGSERIAL PRIMARY KEY,
  order_id BIGINT NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id BIGINT NOT NULL,
  product_name VARCHAR(255) NOT NULL,
  quantity INTEGER NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  subtotal DECIMAL(10, 2) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- 7. CREATE FUNCTION TO UPDATE updated_at TIMESTAMP
-- ============================================
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Drop existing triggers if they exist, then create new ones
DROP TRIGGER IF EXISTS update_products_updated_at ON products;
DROP TRIGGER IF EXISTS update_orders_updated_at ON orders;
DROP TRIGGER IF EXISTS update_dealers_updated_at ON dealers;
DROP TRIGGER IF EXISTS update_dealer_requests_updated_at ON dealer_requests;

-- Create triggers to auto-update updated_at
CREATE TRIGGER update_products_updated_at BEFORE UPDATE ON products
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_orders_updated_at BEFORE UPDATE ON orders
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_dealers_updated_at BEFORE UPDATE ON dealers
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_dealer_requests_updated_at BEFORE UPDATE ON dealer_requests
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ============================================
-- 8. INSERT DEFAULT PRODUCTS
-- ============================================
INSERT INTO products (name, category, price, discount, min_order, stock) VALUES
('Breath Easy', 'Medicine', 90.00, 10, 50, 1000),
('Anti Bacto Clear', 'Medicine', 14.25, 5, 50, 1000),
('Methylene Blue', 'Medicine', 90.00, 10, 50, 1000),
('Algae Assassin', 'Medicine', 4.50, 10, 50, 1000),
('Shrimp-E', 'Fish Food', 135.00, 10, 50, 1000),
('Blood Worms', 'Fish Food', 120.00, 8, 50, 1000),
('Micro Bites', 'Fish Food', 100.00, 10, 50, 1000),
('Foxtail Seeds', 'Birds Food', 450.00, 10, 50, 1000),
('Mix Seeds', 'Birds Food', 400.00, 10, 50, 1000),
('Sunflower Seeds', 'Birds Food', 350.00, 10, 50, 1000)
ON CONFLICT DO NOTHING;

-- ============================================
-- 9. ENABLE ROW LEVEL SECURITY (RLS)
-- ============================================
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE dealers ENABLE ROW LEVEL SECURITY;
ALTER TABLE dealer_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;

-- ============================================
-- 10. CREATE POLICIES (Allow all operations for now)
-- ============================================
-- Drop existing policies if they exist
DROP POLICY IF EXISTS "Allow all on products" ON products;
DROP POLICY IF EXISTS "Allow all on orders" ON orders;
DROP POLICY IF EXISTS "Allow all on order_items" ON order_items;
DROP POLICY IF EXISTS "Allow all on dealers" ON dealers;
DROP POLICY IF EXISTS "Allow all on dealer_requests" ON dealer_requests;
DROP POLICY IF EXISTS "Allow all on notifications" ON notifications;

-- Create new policies
CREATE POLICY "Allow all on products" ON products FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all on orders" ON orders FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all on order_items" ON order_items FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all on dealers" ON dealers FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all on dealer_requests" ON dealer_requests FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all on notifications" ON notifications FOR ALL USING (true) WITH CHECK (true);

-- ============================================
-- 11. ENABLE REALTIME (for real-time updates)
-- ============================================
-- Note: These commands may show warnings if tables are already added, which is fine
DO $$
BEGIN
    -- Try to add tables to realtime publication (ignore if already added)
    BEGIN
        ALTER PUBLICATION supabase_realtime ADD TABLE products;
    EXCEPTION WHEN OTHERS THEN NULL;
    END;
    
    BEGIN
        ALTER PUBLICATION supabase_realtime ADD TABLE orders;
    EXCEPTION WHEN OTHERS THEN NULL;
    END;
    
    BEGIN
        ALTER PUBLICATION supabase_realtime ADD TABLE order_items;
    EXCEPTION WHEN OTHERS THEN NULL;
    END;
    
    BEGIN
        ALTER PUBLICATION supabase_realtime ADD TABLE dealers;
    EXCEPTION WHEN OTHERS THEN NULL;
    END;
    
    BEGIN
        ALTER PUBLICATION supabase_realtime ADD TABLE dealer_requests;
    EXCEPTION WHEN OTHERS THEN NULL;
    END;
    
    BEGIN
        ALTER PUBLICATION supabase_realtime ADD TABLE notifications;
    EXCEPTION WHEN OTHERS THEN NULL;
    END;
END $$;

-- ============================================
-- VERIFICATION QUERIES (Optional - run to check)
-- ============================================
-- SELECT COUNT(*) as product_count FROM products;
-- SELECT * FROM products LIMIT 5;

