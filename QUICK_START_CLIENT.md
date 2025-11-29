# Quick Start Guide for Client

## 🚀 5-Minute Setup

### Step 1: Create Supabase Account (2 minutes)
1. Go to https://supabase.com
2. Sign up (use GitHub or email)
3. Click "New Project"
4. Fill in:
   - Name: `Prakruthi Dealer System`
   - Password: (create strong password)
   - Region: Choose closest location
5. Click "Create new project"
6. Wait 2-3 minutes

### Step 2: Set Up Database (1 minute)
1. In Supabase dashboard, click **"SQL Editor"**
2. Click **"New query"**
3. Open `supabase-setup.sql` file
4. Copy ALL contents and paste into SQL Editor
5. Click **"Run"**
6. Wait for "Success" message

### Step 3: Get Credentials (1 minute)
1. Click **Settings** (gear icon) → **API**
2. Copy these two values:
   - **Project URL**: `https://xxxxx.supabase.co`
   - **anon/public key**: `eyJhbGci...` (long string)

### Step 4: Update Code (1 minute)
1. Open all HTML files in the project
2. Find this in each file:
   ```html
   <script>
     window.__SUPABASE_URL = 'OLD_URL';
     window.__SUPABASE_ANON_KEY = 'OLD_KEY';
   </script>
   ```
3. Replace `OLD_URL` with your Project URL
4. Replace `OLD_KEY` with your anon key
5. Save all files

### Step 5: Test (30 seconds)
1. Open `dealer.html` in browser
2. Press F12 (open console)
3. Look for: "Supabase initialized successfully" ✅
4. If you see errors, check credentials again

---

## ✅ Done!

Your database is now set up and ready to use.

**Next Steps:**
- Add products via `admin-preview.html`
- Accept dealer registrations
- Process orders

**Need Help?** See `CLIENT_SETUP_GUIDE.md` for detailed instructions.

