# Supabase Credentials Template

**Fill in these details and share with your client:**

---

## Your Supabase Project Details

**Project Name:** _________________________

**Project URL:** `https://_________________________.supabase.co`

**Anon/Public Key:** 
```
_________________________________________________________
_________________________________________________________
```

**Database Password:** _________________________ (Keep this secure!)

**Project Region:** _________________________

---

## Where to Find These Credentials

1. **Project URL & Anon Key:**
   - Go to Supabase Dashboard
   - Click **Settings** (gear icon) → **API**
   - Copy **Project URL** and **anon/public key**

2. **Database Password:**
   - This was set when creating the project
   - If forgotten, you can reset it in Settings → Database

3. **Project Region:**
   - Visible in Settings → General

---

## Files That Need Updating

Update these credentials in the following files:

- [ ] index.html
- [ ] dealer.html
- [ ] dealer-cart.html
- [ ] dealer-dashboard.html
- [ ] dealer-orders.html
- [ ] dealer-notifications.html
- [ ] dealer-products.html
- [ ] admin.html
- [ ] admin-dashboard.html
- [ ] admin-orders.html
- [ ] admin-preview.html

**Look for this section in each file:**
```html
<script>
  window.__SUPABASE_URL = 'OLD_URL_HERE';
  window.__SUPABASE_ANON_KEY = 'OLD_KEY_HERE';
</script>
```

**Replace with:**
```html
<script>
  window.__SUPABASE_URL = 'YOUR_PROJECT_URL';
  window.__SUPABASE_ANON_KEY = 'YOUR_ANON_KEY';
</script>
```

---

## Quick Setup Steps

1. ✅ Create Supabase account at https://supabase.com
2. ✅ Create new project
3. ✅ Run `supabase-setup.sql` in SQL Editor
4. ✅ Get credentials from Settings → API
5. ✅ Update all HTML files with new credentials
6. ✅ Test the application

For detailed instructions, see `CLIENT_SETUP_GUIDE.md`

