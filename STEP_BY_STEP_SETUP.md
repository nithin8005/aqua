# 📝 Step-by-Step Supabase Integration Guide

Follow these steps in order to integrate Supabase with your Prakruthi Dealer website.

---

## STEP 1: Create Supabase Account

1. **Open your web browser**
2. **Go to:** https://supabase.com
3. **Click "Start your project"** (top right) or **"Sign in"** if you have an account
4. **Sign up with:**
   - GitHub (recommended)
   - Email
   - Google
5. **Complete signup** and verify email if needed

---

## STEP 2: Create New Project

1. **After logging in**, you'll see the Supabase dashboard
2. **Click "New Project"** button (green button, top right)
3. **Fill in the form:**
   - **Organization:** Select or create new
   - **Project Name:** `prakruthi-dealer` (or any name you like)
   - **Database Password:** 
     - Create a strong password
     - **⚠️ SAVE THIS PASSWORD!** You'll need it later
     - Example: `MySecurePass123!`
   - **Region:** Choose closest to you
     - India: `Southeast Asia (Singapore)` or `Asia Pacific (Mumbai)`
     - US: `US East` or `US West`
   - **Pricing Plan:** Select **Free** (for now)
4. **Click "Create new project"**
5. **Wait 2-3 minutes** for project to initialize
   - You'll see a loading screen
   - Don't close the browser!

---

## STEP 3: Get Your Credentials

Once project is ready:

1. **In Supabase Dashboard**, look at the **left sidebar**
2. **Click "Settings"** (gear icon at bottom)
3. **Click "API"** (under Project Settings)
   - ⚠️ **NOT "API Keys"** - that's a different page!
   - You want the main **"API"** page
4. **You'll see a page with "Project URL" and "Project API keys" section**

   **a) Project URL:**
   - Look for the section labeled **"Project URL"**
   - You'll see: `https://wgknnkxfgmkfgwapmnlp.supabase.co` (your actual URL will be different)
   - **Click the copy icon** next to it (or select and copy)
   - **Save this URL**

   **b) Anon/Public Key:**
   - Scroll down to **"Project API keys"** section
   - Find the key labeled **`anon` `public`**
   - It's a very long string starting with `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`
   - **Click the eye icon** 👁️ to reveal it (if hidden)
   - **Click the copy icon** next to it
   - **Save this key**

5. **Save both values** in a text file or note:
   ```
   Project URL: https://wgknnkxfgmkfgwapmnlp.supabase.co
   Anon Key: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indna25ua3hmZ21rZmd3YXBtbmxwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3MzQ1NjEyMzAsImV4cCI6MjA1MDEzNzIzMH0.xxxxxxxxxxxxx
   ```

**⚠️ Important Notes:**
- The **"API Keys"** page you might see is for creating custom API keys (you don't need this)
- You need the **`anon` `public`** key from the main API settings page
- The Project URL is usually at the top of the API settings page

---

## STEP 4: Create Database Tables

1. **In Supabase Dashboard**, click **"SQL Editor"** in left sidebar
2. **Click "New Query"** button (top right)
3. **Open the file `supabase-setup.sql`** from your project folder
4. **Select all text** in that file (Ctrl+A)
5. **Copy it** (Ctrl+C)
6. **Paste into Supabase SQL Editor** (Ctrl+V)
7. **Click "Run"** button (or press Ctrl+Enter)
8. **Wait for success message:**
   - Should see: "Success. No rows returned"
   - Or: Green checkmark ✅

**What this does:**
- Creates 3 tables: `products`, `orders`, `order_items`
- Inserts 10 default products
- Sets up real-time updates
- Configures security

---

## STEP 5: Verify Tables Created

1. **Click "Table Editor"** in left sidebar
2. **You should see 3 tables:**
   - `products` (should have 10 rows)
   - `orders` (empty)
   - `order_items` (empty)
3. **Click on `products` table** to see the data
4. **Verify you see products like:**
   - Breath Easy
   - Anti Bacto Clear
   - Methylene Blue
   - etc.

**If tables are missing:** Go back to Step 4 and run SQL again.

---

## STEP 6: Enable Real-time Updates

1. **Click "Database"** in left sidebar
2. **Click "Replication"** (under Database)
3. **You should see your tables listed**
4. **Enable replication for:**
   - ✅ `products` (toggle ON)
   - ✅ `orders` (toggle ON)
   - ✅ `order_items` (toggle ON)

**OR run this SQL in SQL Editor:**
```sql
ALTER PUBLICATION supabase_realtime ADD TABLE products;
ALTER PUBLICATION supabase_realtime ADD TABLE orders;
ALTER PUBLICATION supabase_realtime ADD TABLE order_items;
```

---

## STEP 7: Update index.html

1. **Open `index.html`** in your code editor
2. **Find line 462-467** (near the end, before `</body>`)
3. **You'll see:**
   ```html
   <!-- Supabase Configuration - Update these values when deploying -->
   <script>
     // Set your Supabase credentials here:
     // window.__SUPABASE_URL = 'https://your-project.supabase.co';
     // window.__SUPABASE_ANON_KEY = 'your-anon-key';
   </script>
   ```
4. **Uncomment and update** (remove `//` and add your values):
   ```html
   <!-- Supabase Configuration -->
   <script>
     window.__SUPABASE_URL = 'https://YOUR-PROJECT-ID.supabase.co';
     window.__SUPABASE_ANON_KEY = 'YOUR-ANON-KEY-HERE';
   </script>
   ```
5. **Replace:**
   - `YOUR-PROJECT-ID` → Your actual Project URL from Step 3
   - `YOUR-ANON-KEY-HERE` → Your actual anon key from Step 3
6. **Save the file** (Ctrl+S)

**Example:**
```html
<script>
  window.__SUPABASE_URL = 'https://abcdefghijklmnop.supabase.co';
  window.__SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFiY2RlZmdoaWprbG1ub3AiLCJyb2xlIjoiYW5vbiIsImlhdCI6MTYxNjIzOTAyMiwiZXhwIjoxOTMxODE1MDIyfQ.xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx';
</script>
```

---

## STEP 8: Update dealer.html

1. **Open `dealer.html`** in your code editor
2. **Find line 343-348** (near the end, before `</body>`)
3. **Do the same as Step 7:**
   - Uncomment the script
   - Add your Supabase URL and key
4. **Save the file** (Ctrl+S)

---

## STEP 9: Update admin.html

1. **Open `admin.html`** in your code editor
2. **Find line 137-142** (near the end, before `</body>`)
3. **Do the same as Step 7:**
   - Uncomment the script
   - Add your Supabase URL and key
4. **Save the file** (Ctrl+S)

---

## STEP 10: Test Locally

1. **Open `dealer.html`** in your browser
   - Right-click file → Open with → Browser
   - Or drag file into browser
2. **Open Browser Console:**
   - Press **F12** (or Right-click → Inspect → Console tab)
3. **Check for errors:**
   - ✅ **Good:** No red errors, products should load
   - ❌ **Bad:** Red errors about Supabase
4. **Test product display:**
   - You should see product cards
   - Products should show prices, discounts, etc.
5. **Test admin page:**
   - Open `admin.html`
   - Should see products in admin view
   - Try editing a product price

---

## STEP 11: Test Real-time Updates

1. **Open `admin.html`** in one browser tab
2. **Open `dealer.html`** in another tab (or different browser)
3. **In admin.html:**
   - Change a product price (e.g., change 90 to 100)
   - Click "Save Changes"
4. **In dealer.html:**
   - Product price should update **automatically** (within 1-2 seconds)
   - No page refresh needed!

**If real-time doesn't work:**
- Go back to Step 6
- Make sure replication is enabled
- Refresh both pages

---

## STEP 12: Test Order Flow

1. **Open `dealer.html`**
2. **Add products to cart:**
   - Change quantity
   - Click "Add to Cart"
3. **Fill order form:**
   - Name: Test Dealer
   - Phone: 1234567890
   - Address: Test Address
4. **Click "Place Order"**
5. **Open `admin.html`**
6. **Go to Orders section**
7. **You should see the new order!**
8. **Click "Approve" or "Reject"**
9. **Go back to dealer.html**
10. **Check "My Orders" section**
11. **Order status should update automatically!**

---

## ✅ Verification Checklist

Before deploying, verify:

- [ ] Supabase project created successfully
- [ ] Credentials saved (URL + anon key)
- [ ] SQL script run without errors
- [ ] 3 tables visible in Table Editor
- [ ] 10 products in products table
- [ ] Real-time replication enabled
- [ ] All 3 HTML files updated with credentials
- [ ] Products load in dealer.html
- [ ] Products load in admin.html
- [ ] Real-time updates work (admin → dealer)
- [ ] Orders can be placed
- [ ] Orders visible in admin
- [ ] Order status updates work

---

## 🐛 Common Issues & Fixes

### Issue: "Supabase not initialized" error
**Fix:**
- Check credentials are correct (no extra spaces)
- Make sure you removed `//` comments
- Refresh browser

### Issue: "Failed to fetch products"
**Fix:**
- Verify Project URL is correct
- Verify anon key is correct
- Check Supabase project is active (not paused)
- Check browser console for specific error

### Issue: Products not showing
**Fix:**
- Check `products` table has data (Table Editor)
- Verify products have `active = true`
- Check browser console for errors
- Try hard refresh (Ctrl+F5)

### Issue: Real-time not working
**Fix:**
- Go to Database → Replication
- Enable replication for all 3 tables
- Refresh browser
- Check browser console for connection errors

### Issue: Orders not saving
**Fix:**
- Check Row Level Security policies
- Verify `orders` and `order_items` tables exist
- Check browser console for specific error

---

## 🎉 Success!

If all steps completed successfully:
- ✅ Your website is connected to Supabase
- ✅ Products load from database
- ✅ Orders save to database
- ✅ Real-time updates work
- ✅ Ready to deploy to Hostinger!

---

## 📞 Need Help?

1. **Check browser console** (F12) for specific errors
2. **Verify all steps** completed above
3. **Check Supabase dashboard** - is project active?
4. **Review `SUPABASE_INTEGRATION_GUIDE.md`** for more details

---

## 🚀 Next: Deploy to Hostinger

Once Supabase is working locally:
1. Upload all files to Hostinger `public_html`
2. That's it! No backend deployment needed.

See `HOSTINGER_SETUP.md` for deployment steps.

