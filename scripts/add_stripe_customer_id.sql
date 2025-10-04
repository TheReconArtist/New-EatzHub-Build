-- Add stripe_customer_id column to restaurants table
ALTER TABLE restaurants 
ADD COLUMN IF NOT EXISTS stripe_customer_id TEXT;

-- Add index for faster lookups
CREATE INDEX IF NOT EXISTS idx_restaurants_stripe_customer_id 
ON restaurants(stripe_customer_id);

-- Add comment to document the column
COMMENT ON COLUMN restaurants.stripe_customer_id IS 'Stripe customer ID for subscription management';
