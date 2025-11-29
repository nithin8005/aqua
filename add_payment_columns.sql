-- ============================================
-- ADD PAYMENT COLUMNS TO ORDERS TABLE
-- ============================================
-- Run this in Supabase SQL Editor to enable payment tracking

ALTER TABLE orders
ADD COLUMN IF NOT EXISTS payment_id TEXT,
ADD COLUMN IF NOT EXISTS payment_status TEXT DEFAULT 'PENDING',
ADD COLUMN IF NOT EXISTS payment_order_id TEXT,
ADD COLUMN IF NOT EXISTS payment_signature TEXT;

-- Verify the columns were added
SELECT column_name, data_type, column_default
FROM information_schema.columns
WHERE table_name = 'orders'
AND column_name LIKE 'payment%'
ORDER BY column_name;

