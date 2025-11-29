# 🎯 Easy Setup Guide - 3 Simple Steps

## Step 1: Create Database (5 minutes)

### 1.1 Sign Up
- Go to: **https://supabase.com**
- Click **"Start your project"**
- Sign up with **GitHub** (easiest) or email

### 1.2 Create Project
- Click **"New Project"** button
- Fill in:
  - **Name**: `Prakruthi` (or any name)
  - **Password**: Create a password (save it!)
  - **Region**: Choose closest to you
- Click **"Create new project"**
- Wait 2 minutes ⏳

### 1.3 Setup Tables
- Click **"SQL Editor"** (left menu)
- Click **"New query"**
- Open file: `supabase-setup.sql`
- **Copy everything** from that file
- **Paste** into SQL Editor
- Click **"Run"** button (or press Ctrl+Enter)
- Wait for ✅ "Success"

**Done!** Your database is ready.

---

## Step 2: Get Your Keys (2 minutes)

1. Click **Settings** (⚙️ icon, bottom left)
2. Click **"API"** (in left menu)
3. You'll see two boxes:

   **Box 1: Project URL**
   ```
   https://xxxxxxxxxxxxx.supabase.co
   ```
   👆 Copy this

   **Box 2: anon public key**
   ```
   eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
   ```
   👆 Copy this (it's long!)

4. **Save both** somewhere safe (notepad, email yourself)

---

## Step 3: Update Files (3 minutes)

### Option A: Easy Way (VS Code or any editor)

1. Open your project folder in VS Code (or any code editor)
2. Press **Ctrl+Shift+H** (Find & Replace in all files)
3. Find this:
   ```
   https://wgknnkxfgmkfgwapmnlp.supabase.co
   ```
4. Replace with **YOUR Project URL** (from Step 2)
5. Click **"Replace All"**
6. Now find this:
   ```
   eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indna25ua3hmZ21rZmd3YXBtbmxwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM1NDI5ODMsImV4cCI6MjA3OTExODk4M30.65dzy4NY6nN6SU2NXQeu5WhPkby4zig9rUAFCBc7UTo
   ```
7. Replace with **YOUR anon key** (from Step 2)
8. Click **"Replace All"**
9. **Save all files** (Ctrl+K, S)

### Option B: Manual Way (if no code editor)

Open these 11 files one by one and update:

1. `index.html`
2. `dealer.html`
3. `dealer-cart.html`
4. `dealer-dashboard.html`
5. `dealer-orders.html`
6. `dealer-notifications.html`
7. `dealer-products.html`
8. `admin.html`
9. `admin-dashboard.html`
10. `admin-orders.html`
11. `admin-preview.html`

**In each file, find this:**
```html
<script>
  window.__SUPABASE_URL = 'https://wgknnkxfgmkfgwapmnlp.supabase.co';
  window.__SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...';
</script>
```

**Replace with your values:**
```html
<script>
  window.__SUPABASE_URL = 'YOUR_PROJECT_URL_HERE';
  window.__SUPABASE_ANON_KEY = 'YOUR_ANON_KEY_HERE';
</script>
```

---

## ✅ Test It Works

1. Open `dealer.html` in browser
2. Press **F12** (opens console)
3. Look for: ✅ **"Supabase initialized successfully"**
4. If you see errors → Check your keys again

---

## 🎉 Done!

That's it! Your system is now connected to your own database.

**What you can do now:**
- ✅ Add products (admin-preview.html)
- ✅ Accept dealers (admin.html)
- ✅ Process orders (admin-orders.html)
- ✅ Everything saves to your database!

---

## 🆘 Need Help?

**Problem: "Supabase not initialized"**
→ Check if you updated all 11 files correctly

**Problem: "Table doesn't exist"**
→ Run the `supabase-setup.sql` file again

**Problem: Can't find the keys**
→ Go to Supabase → Settings → API

**Still stuck?**
→ Check browser console (F12) for error messages

