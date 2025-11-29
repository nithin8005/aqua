# Complete Supabase Integration Guide

## 🎯 Step-by-Step Setup

### Step 1: Create Supabase Account & Project

1. **Go to [supabase.com](https://supabase.com)**
2. **Sign up** (free account)
3. **Click "New Project"**
4. **Fill in details:**
   - Project Name: `prakruthi-dealer` (or any name)
   - Database Password: **Save this password!** (you'll need it)
   - Region: Choose closest to you (e.g., `Southeast Asia (Singapore)`)
5. **Click "Create new project"**
6. **Wait 2-3 minutes** for project to initialize

---

### Step 2: Get Your Credentials

1. **In Supabase Dashboard**, go to **Settings** → **API**
2. **Copy these values:**
   - **Project URL**: `https://xxxxx.supabase.co`
   - **anon/public key**: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...` (long string)

**⚠️ Important:** Keep these credentials secure!

---

### Step 3: Create Database Tables

1. **In Supabase Dashboard**, click **SQL Editor** (left sidebar)
2. **Click "New Query"**
3. **Open the file `supabase-setup.sql`** from your project
4. **Copy the entire contents** and paste into SQL Editor
5. **Click "Run"** (or press Ctrl+Enter)
6. **Wait for success message** ✅

**What this does:**
- Creates `products` table
- Creates `orders` table  
- Creates `order_items` table
- Inserts 10 default products
- Enables real-time updates
- Sets up security policies

---

### Step 4: Verify Tables Created

1. **Go to Table Editor** (left sidebar)
2. **You should see:**
   - `products` (with 10 rows)
   - `orders` (empty)
   - `order_items` (empty)

---

### Step 5: Enable Realtime (Important!)

1. **Go to Database** → **Replication** (left sidebar)
2. **Enable replication for:**
   - ✅ `products` table
   - ✅ `orders` table
   - ✅ `order_items` table

**Or run this SQL:**
```sql
ALTER PUBLICATION supabase_realtime ADD TABLE products;
ALTER PUBLICATION supabase_realtime ADD TABLE orders;
ALTER PUBLICATION supabase_realtime ADD TABLE order_items;
```

---

### Step 6: Update Frontend Configuration

**Update these 3 files with your Supabase credentials:**

#### `index.html` (around line 462):
```html
<!-- Supabase Configuration -->
<script>
  window.__SUPABASE_URL = 'https://YOUR-PROJECT-ID.supabase.co';
  window.__SUPABASE_ANON_KEY = 'YOUR-ANON-KEY-HERE';
</script>
<script src="script.js"></script>
```

#### `dealer.html` (around line 343):
```html
<!-- Supabase Configuration -->
<script>
  window.__SUPABASE_URL = 'https://YOUR-PROJECT-ID.supabase.co';
  window.__SUPABASE_ANON_KEY = 'YOUR-ANON-KEY-HERE';
</script>
<script src="script.js"></script>
```

#### `admin.html` (around line 137):
```html
<!-- Supabase Configuration -->
<script>
  window.__SUPABASE_URL = 'https://YOUR-PROJECT-ID.supabase.co';
  window.__SUPABASE_ANON_KEY = 'YOUR-ANON-KEY-HERE';
</script>
<script src="script.js"></script>
```

**Replace:**
- `YOUR-PROJECT-ID` → Your actual project ID from Supabase
- `YOUR-ANON-KEY-HERE` → Your actual anon key from Supabase

---

### Step 7: Test Locally

1. **Open `dealer.html`** in your browser
2. **Open browser console** (F12)
3. **Check for errors:**
   - Should see: "Product changed:" messages (real-time working)
   - No red errors
4. **Try adding product to cart** → Should work
5. **Open `admin.html`** → Should see products

---

## 🔍 Troubleshooting

### Error: "Supabase not initialized"
**Fix:** Make sure Supabase library loads before script.js. The code handles this automatically, but if issues persist:
- Check browser console for script loading errors
- Verify credentials are correct

### Error: "Failed to fetch products"
**Fix:** 
1. Check Supabase URL and key are correct
2. Verify tables exist in Supabase dashboard
3. Check Row Level Security policies are set correctly

### Real-time not working
**Fix:**
1. Go to Database → Replication
2. Enable replication for all tables
3. Refresh browser

### Products not showing
**Fix:**
1. Check `products` table has data (Table Editor)
2. Verify `active = true` for products
3. Check browser console for errors

---

## ✅ Verification Checklist

- [ ] Supabase project created
- [ ] Credentials copied (URL + anon key)
- [ ] SQL script run successfully
- [ ] Tables visible in Table Editor
- [ ] 10 products inserted
- [ ] Realtime enabled for all tables
- [ ] Frontend files updated with credentials
- [ ] Tested locally - products load
- [ ] Tested locally - orders work

---

## 🚀 Next Steps After Integration

1. **Test order placement** (dealer page)
2. **Test order approval** (admin page)
3. **Test product updates** (admin → dealer sync)
4. **Deploy to Hostinger** (just upload files!)

---

## 📞 Need Help?

- Check Supabase docs: [supabase.com/docs](https://supabase.com/docs)
- Check browser console for specific errors
- Verify all steps completed above

---

## 🎉 You're Done!

Once integrated, your system will have:
- ✅ Real-time product updates
- ✅ Real-time order tracking
- ✅ No backend code to maintain
- ✅ Free hosting (Supabase free tier)

