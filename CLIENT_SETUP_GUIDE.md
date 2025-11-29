# Client Setup Guide - Supabase Database Configuration

This guide will help your client set up their own Supabase database and configure the application to use it.

## 📋 Table of Contents
1. [Create Supabase Account](#1-create-supabase-account)
2. [Create New Project](#2-create-new-project)
3. [Set Up Database Schema](#3-set-up-database-schema)
4. [Configure Application](#4-configure-application)
5. [Test the Setup](#5-test-the-setup)
6. [Optional: Transfer Existing Data](#6-optional-transfer-existing-data)

---

## 1. Create Supabase Account

1. Go to [https://supabase.com](https://supabase.com)
2. Click **"Start your project"** or **"Sign up"**
3. Sign up using:
   - GitHub account (recommended), or
   - Email address
4. Verify your email if required

---

## 2. Create New Project

1. Once logged in, click **"New Project"**
2. Fill in the project details:
   - **Name**: `Prakruthi Dealer System` (or your preferred name)
   - **Database Password**: Create a strong password (save it securely!)
   - **Region**: Choose closest to your location (e.g., `Southeast Asia (Singapore)`)
   - **Pricing Plan**: Select **Free** (or paid plan if needed)
3. Click **"Create new project"**
4. Wait 2-3 minutes for the project to be created

---

## 3. Set Up Database Schema

### Step 3.1: Open SQL Editor

1. In your Supabase dashboard, click **"SQL Editor"** in the left sidebar
2. Click **"New query"**

### Step 3.2: Run the Setup Script

1. Open the file `supabase-setup.sql` from this project
2. Copy **ALL** the contents
3. Paste into the Supabase SQL Editor
4. Click **"Run"** (or press `Ctrl+Enter`)
5. Wait for the script to complete (you should see "Success" message)

### Step 3.3: Verify Tables Created

1. Go to **"Table Editor"** in the left sidebar
2. You should see these tables:
   - ✅ `products`
   - ✅ `orders`
   - ✅ `order_items`
   - ✅ `dealers`
   - ✅ `dealer_requests`
   - ✅ `notifications`

### Step 3.4: Add Payment Columns (If Not Already Added)

If the payment columns weren't added, run this in SQL Editor:

```sql
ALTER TABLE orders
ADD COLUMN IF NOT EXISTS payment_id TEXT,
ADD COLUMN IF NOT EXISTS payment_status TEXT DEFAULT 'PENDING',
ADD COLUMN IF NOT EXISTS payment_order_id TEXT,
ADD COLUMN IF NOT EXISTS payment_signature TEXT;
```

---

## 4. Configure Application

### Step 4.1: Get Your Supabase Credentials

1. In Supabase dashboard, go to **"Settings"** (gear icon)
2. Click **"API"** in the left sidebar
3. You'll see two important values:
   - **Project URL**: `https://xxxxxxxxxxxxx.supabase.co`
   - **anon/public key**: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`

### Step 4.2: Update Credentials in HTML Files

You need to update the Supabase credentials in **ALL** these files:

1. **index.html**
2. **dealer.html**
3. **dealer-cart.html**
4. **dealer-dashboard.html**
5. **dealer-orders.html**
6. **dealer-notifications.html**
7. **dealer-products.html**
8. **admin.html**
9. **admin-dashboard.html**
10. **admin-orders.html**
11. **admin-preview.html**

**In each file, find this section:**

```html
<script>
  window.__SUPABASE_URL = 'https://wgknnkxfgmkfgwapmnlp.supabase.co';
  window.__SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...';
</script>
```

**Replace with your client's credentials:**

```html
<script>
  window.__SUPABASE_URL = 'https://YOUR_PROJECT_ID.supabase.co';
  window.__SUPABASE_ANON_KEY = 'YOUR_ANON_KEY_HERE';
</script>
```

### Step 4.3: Quick Find & Replace Method

**Option A: Manual Update**
- Open each HTML file
- Find `window.__SUPABASE_URL` and `window.__SUPABASE_ANON_KEY`
- Replace with new values

**Option B: Using Code Editor (VS Code)**
1. Open VS Code
2. Press `Ctrl+Shift+H` (Find & Replace in Files)
3. Find: `https://wgknnkxfgmkfgwapmnlp.supabase.co`
4. Replace: `https://YOUR_PROJECT_ID.supabase.co`
5. Click "Replace All"
6. Repeat for the ANON_KEY

---

## 5. Test the Setup

### Step 5.1: Test Database Connection

1. Open `dealer.html` in a browser
2. Open browser console (F12)
3. Look for messages like:
   - ✅ "Supabase initialized successfully"
   - ✅ "Loaded X products from Supabase"
4. If you see errors, check:
   - Credentials are correct
   - Database tables exist
   - Internet connection is active

### Step 5.2: Test Adding a Product

1. Go to `admin-preview.html`
2. Login as admin
3. Click "+ Add Product"
4. Fill in product details
5. Click "Add Product"
6. Check if product appears in the preview

### Step 5.3: Test Dealer Registration

1. Go to `dealer.html`
2. Fill in dealer registration form
3. Submit the form
4. Check Supabase dashboard → `dealer_requests` table
5. You should see the new request

---

## 6. Optional: Transfer Existing Data

If you have existing data in your current database and want to transfer it:

### Step 6.1: Export Data from Old Database

1. Go to your old Supabase project
2. For each table (`products`, `dealers`, `orders`, etc.):
   - Go to **Table Editor**
   - Click on the table
   - Click **"..."** menu → **"Export as CSV"**
   - Download the CSV file

### Step 6.2: Import Data to New Database

1. Go to your client's new Supabase project
2. For each CSV file:
   - Go to **Table Editor**
   - Click on the table
   - Click **"Insert"** → **"Import data from CSV"**
   - Upload the CSV file
   - Map columns if needed
   - Click **"Import"**

### Step 6.3: Verify Data Transfer

1. Check each table in Table Editor
2. Verify row counts match
3. Test the application to ensure data displays correctly

---

## 🔒 Security Notes

### Important Security Settings

1. **Row Level Security (RLS)**
   - The setup script enables RLS on all tables
   - Policies are set to allow all operations (for simplicity)
   - For production, you may want to restrict access

2. **API Keys**
   - The `anon` key is safe to use in frontend code
   - **NEVER** share your `service_role` key (it has admin access)
   - The `anon` key is already in the HTML files (this is normal)

3. **Database Password**
   - Keep the database password secure
   - Store it in a password manager
   - You'll need it if you want to connect via database tools

---

## 📝 Quick Checklist

Before handing over to client, ensure:

- [ ] Client has created Supabase account
- [ ] New project is created
- [ ] Database schema is set up (all tables exist)
- [ ] Payment columns added to orders table
- [ ] All HTML files updated with new credentials
- [ ] Test: Products can be added
- [ ] Test: Dealers can register
- [ ] Test: Orders can be placed
- [ ] Test: Payments work (if using Razorpay)
- [ ] Client has Supabase login credentials
- [ ] Client knows how to access Supabase dashboard

---

## 🆘 Troubleshooting

### Issue: "Supabase not initialized" error

**Solution:**
- Check if credentials are correct in HTML files
- Verify Supabase project is active
- Check browser console for specific error messages

### Issue: "Table doesn't exist" error

**Solution:**
- Run the `supabase-setup.sql` script again
- Check Table Editor to verify tables exist

### Issue: "Permission denied" error

**Solution:**
- Go to Supabase → Settings → API
- Check if RLS policies are correct
- Verify `anon` key is being used (not `service_role`)

### Issue: Products not showing

**Solution:**
- Check if products table has data
- Verify `active` column is set to `true` for products
- Check browser console for errors

---

## 📞 Support

If your client needs help:
1. Check this guide first
2. Review Supabase documentation: https://supabase.com/docs
3. Check browser console (F12) for error messages
4. Verify all credentials are correct

---

## 🎉 You're Done!

Once all steps are complete, your client will have:
- ✅ Their own Supabase database
- ✅ Fully configured application
- ✅ Ability to manage products, dealers, and orders
- ✅ Secure, cloud-hosted database

**Next Steps for Client:**
1. Add initial products via admin-preview.html
2. Start accepting dealer registrations
3. Process orders through admin dashboard
4. Monitor activity via Supabase dashboard

