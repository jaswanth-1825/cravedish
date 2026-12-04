-- CraveDish: enable automatic order inserts from the signed-in website.
-- Run once in Supabase Dashboard > SQL Editor.

-- Keep the UUID primary key, and store CraveDish IDs such as CD-123456 separately.
ALTER TABLE public.orders
  ADD COLUMN IF NOT EXISTS order_number text;

CREATE UNIQUE INDEX IF NOT EXISTS orders_order_number_unique
  ON public.orders (order_number);

ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;

-- A signed-in customer can read only their own orders.
DROP POLICY IF EXISTS "CraveDish users can read own orders" ON public.orders;
CREATE POLICY "CraveDish users can read own orders"
  ON public.orders
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

-- A signed-in customer can create orders only for their own auth user ID.
DROP POLICY IF EXISTS "CraveDish users can insert own orders" ON public.orders;
CREATE POLICY "CraveDish users can insert own orders"
  ON public.orders
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Allow customers to update their own order (for actions such as cancellation).
DROP POLICY IF EXISTS "CraveDish users can update own orders" ON public.orders;
CREATE POLICY "CraveDish users can update own orders"
  ON public.orders
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

GRANT SELECT, INSERT, UPDATE ON public.orders TO authenticated;

-- Backfill the four (or any other) orders already stored in the user's JSONB state.
-- Re-running this section is safe because order_number has a unique index.
INSERT INTO public.orders (
  id,
  user_id,
  restaurant_name,
  items,
  total,
  delivery_address,
  status,
  created_at,
  order_number
)
SELECT
  gen_random_uuid(),
  user_data.user_id,
  COALESCE(order_data->>'restaurant', 'CraveDish Restaurant'),
  COALESCE(order_data->'items', '[]'::jsonb),
  COALESCE(NULLIF(order_data->>'total', '')::numeric, 0),
  COALESCE(order_data->'address', '{}'::jsonb),
  COALESCE(order_data->>'status', 'Placed'),
  CASE
    WHEN order_data->>'date' IS NOT NULL
      THEN to_timestamp(order_data->>'date', 'FMDD Mon YYYY, FMHH12:MI am')
    ELSE now()
  END,
  order_data->>'id'
FROM public.cravedish_user_data AS user_data
CROSS JOIN LATERAL jsonb_array_elements(
  COALESCE(user_data.state->'orders', '[]'::jsonb)
) AS order_data
WHERE order_data->>'id' IS NOT NULL
ON CONFLICT (order_number) DO NOTHING;
