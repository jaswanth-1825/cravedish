# CraveDish — Supabase Full-Stack Edition

This ZIP preserves the original CraveDish restaurant UI and adds Supabase email/password authentication and cloud-synced user data.

## Included
- Existing home, restaurant listing, restaurant details, profile and ordering UI
- Sign Up, Sign In and Sign Out pages
- Supabase Auth session handling
- Protected Profile & Orders page
- Cloud persistence for the signed-in user's cart, orders, addresses and saved app state
- Row Level Security (RLS): each account can access only its own saved state
- `supabase-schema.sql` database setup

## Important: finish the Supabase connection once

The project URL is already entered in `supabase-config.js`:
`https://sghcvjtcwxbcmpaelgiv.supabase.co`

The Supabase publishable/anon key was not present in the ZIP or the previous project details, so it is intentionally left as a placeholder. The site will not authenticate until you add that key.

### Step 1 — Add your Supabase key
1. Open `supabase-config.js` in VS Code.
2. In Supabase Dashboard, open your project → Project Settings → API Keys (or API).
3. Copy the **Publishable key** (preferred) or legacy **anon/public** key.
4. Replace `PASTE_YOUR_SUPABASE_PUBLISHABLE_OR_ANON_KEY_HERE` with that key.
5. Do NOT use the `service_role` key or any secret key in frontend code.

### Step 2 — Create the database table
1. Open Supabase Dashboard → SQL Editor.
2. Choose New query.
3. Open `supabase-schema.sql` from this ZIP and copy all its SQL.
4. Paste it into SQL Editor and click Run.
5. Confirm the `cravedish_user_data` table appears under Table Editor.

### Step 3 — Configure email authentication
1. Open Supabase Dashboard → Authentication → Providers.
2. Ensure Email is enabled.
3. For local development, open Authentication → URL Configuration.
4. Set Site URL to your local server URL, for example `http://localhost:5500`.
5. Add `http://localhost:5500/**` to Redirect URLs. Add your deployed website URL too when you deploy.

### Step 4 — Run the website
Do not open the HTML files with `file://`.
1. Extract the ZIP.
2. Open the `cravedish` folder in VS Code.
3. Install/use the VS Code **Live Server** extension.
4. Right-click `index.html` → Open with Live Server.
5. Use the Sign Up link to create an account. If email confirmation is enabled, confirm the email before signing in.

## How data is stored
Supabase Auth stores account credentials securely. The `cravedish_user_data` table stores the user's app state as JSONB (cart, orders, delivery addresses and related state). RLS policies enforce `auth.uid() = user_id`. Browser local storage is also used as a fast local cache.

## Notes
- A Supabase project URL and public browser key are required. The public key is safe to use with RLS enabled; never expose a service-role/secret key.
- The website uses the Supabase JavaScript client from jsDelivr, so an internet connection is required.
- This is an ordering website demo: it records orders in the signed-in user's account; it does not connect to restaurant POS systems, delivery partners, or a payment gateway.
- The original sample restaurant/menu catalog remains part of the frontend.

## Automatic order-table saving
New checkout orders are inserted into `public.orders` as well as retained in the existing `cravedish_user_data.state.orders` JSONB state.

1. Run `orders-auto-save-migration.sql` once in Supabase SQL Editor.
2. Confirm `supabase-config.js` contains your Supabase project URL and publishable/anon key (never a service-role/secret key).
3. Sign in to CraveDish and place a test order.
4. In Supabase Table Editor, open `public.orders`. A new row should appear with its `order_number`, restaurant, items, total, address, status and timestamp.

If the insert is rejected, the checkout keeps the cart and displays the Supabase error in the toast/console. Check that the migration ran and the signed-in account matches `user_id`.
