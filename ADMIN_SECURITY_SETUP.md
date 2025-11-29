# 🔒 Admin Security Setup Guide

## ⚠️ CRITICAL: Admin Registration Security

The admin signup now requires **TWO security layers**:

1. **Registration Key** - Secret key required during signup
2. **Email Whitelist** - Only pre-approved emails can register

## 🛡️ Security Features Implemented

### 1. Registration Key Protection
- Admin signup requires a registration key
- Key is defined in `script.js`: `ADMIN_REGISTRATION_KEY`
- **CHANGE THIS IN PRODUCTION!**

### 2. Email Whitelist
- Only whitelisted emails can create admin accounts
- Whitelist stored in Supabase `admin_whitelist` table
- Prevents unauthorized signups

## 📋 Setup Steps

### Step 1: Create Admin Whitelist Table

Run this SQL in Supabase:

```sql
-- Admin Whitelist Table
CREATE TABLE admin_whitelist (
  id SERIAL PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  active BOOLEAN DEFAULT true,
  added_by TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### Step 2: Add First Admin to Whitelist

```sql
-- Add your first admin email to whitelist
INSERT INTO admin_whitelist (email, added_by)
VALUES ('your-admin@example.com', 'system');
```

### Step 3: Change Registration Key

In `script.js`, find and change:

```javascript
const ADMIN_REGISTRATION_KEY = "PRAKRUTHI_ADMIN_2024"; // ⚠️ CHANGE THIS!
```

**Change to something secure like:**
```javascript
const ADMIN_REGISTRATION_KEY = "YourSecureRandomKey123!@#";
```

**Better Option:** Store in environment variable or Supabase config table.

### Step 4: Add More Admins to Whitelist

**Option A: Via SQL**
```sql
INSERT INTO admin_whitelist (email, added_by)
VALUES ('newadmin@example.com', 'existing-admin@example.com');
```

**Option B: Via Admin Dashboard** (if you add this feature)
- Logged-in admin can add emails to whitelist
- More secure and user-friendly

## 🔐 How It Works

### Registration Flow:

1. **User tries to sign up**
   - Enters name, email, password
   - **Must enter registration key**

2. **System checks:**
   - ✅ Registration key is correct?
   - ✅ Email is in whitelist?
   - ✅ Email not already registered?

3. **If all checks pass:**
   - Account is created
   - Admin can login

4. **If any check fails:**
   - Signup is rejected
   - Error message shown

### Login Flow:

1. **User enters email/password**
2. **System verifies:**
   - ✅ Account exists?
   - ✅ Password correct?
   - ✅ Account is active?

3. **If verified:**
   - Admin is logged in
   - Dashboard is accessible

## 🚨 Security Best Practices

### 1. Registration Key
- **Never commit key to Git**
- Use environment variable
- Or store in Supabase config table
- Change regularly
- Use strong random key

### 2. Whitelist Management
- Only add trusted emails
- Remove inactive admins
- Audit whitelist regularly
- Track who added each email

### 3. Additional Security (Optional)
- IP whitelist
- Two-factor authentication
- Rate limiting
- Login attempt tracking

## 📝 Current Registration Key

**Default Key:** `PRAKRUTHI_ADMIN_2024`

**⚠️ CHANGE THIS BEFORE PRODUCTION!**

## 🔧 Adding Admins

### Method 1: Manual SQL (Recommended for First Admin)

```sql
-- 1. Add email to whitelist
INSERT INTO admin_whitelist (email, added_by)
VALUES ('newadmin@example.com', 'you@example.com');

-- 2. Share registration key with new admin
-- 3. New admin signs up with key
```

### Method 2: First Admin Adds Others

1. First admin logs in
2. Uses registration key to sign up
3. First admin can manually add others via SQL
4. Share key with new admins

### Method 3: Create Admin Directly (Bypass Signup)

```sql
-- Create admin directly in database
-- Password will be hashed by trigger
INSERT INTO admins (full_name, email, password, active)
VALUES ('Admin Name', 'admin@example.com', 'plaintextpassword', true);

-- Also add to whitelist
INSERT INTO admin_whitelist (email, added_by)
VALUES ('admin@example.com', 'system');
```

## ✅ Security Checklist

Before going live:

- [ ] Registration key changed from default
- [ ] Whitelist table created
- [ ] First admin added to whitelist
- [ ] Registration key stored securely
- [ ] Test signup with key
- [ ] Test signup without key (should fail)
- [ ] Test signup with non-whitelisted email (should fail)
- [ ] Test login works
- [ ] Remove default key from code comments

## 🎯 Summary

**Before:** Anyone could sign up as admin ❌

**After:** 
- ✅ Requires registration key
- ✅ Requires whitelisted email
- ✅ Double security layer
- ✅ Much more secure!

**Next Steps:**
1. Create whitelist table
2. Add your email to whitelist
3. Change registration key
4. Test signup process
5. Deploy to production

---

**Remember:** Security is only as strong as your weakest link. Keep the registration key secret!

