# 🚀 Hostinger Quick Start Guide

## Step-by-Step Deployment

### 1. Prepare Your Files

Before uploading, make sure:
- [ ] All files are ready
- [ ] Supabase credentials are updated (production keys)
- [ ] Database tables are created in Supabase
- [ ] Password hashing is implemented (CRITICAL!)

### 2. Access Hostinger

1. Login to [Hostinger hPanel](https://hpanel.hostinger.com)
2. Go to **File Manager**
3. Navigate to `public_html` folder

### 3. Upload Files

**Option A: Using File Manager**
1. Click **Upload** button
2. Select all your files:
   - `index.html`
   - `dealer.html`
   - `admin.html`
   - `script.js`
   - `styles.css`
   - `.htaccess`
   - `assets/` folder (with logo.jpg)
3. Wait for upload to complete

**Option B: Using FTP**
1. Use FileZilla or similar FTP client
2. Connect using FTP credentials from Hostinger
3. Upload to `public_html/` directory

### 4. Set File Permissions

In File Manager, set permissions:
- Files: `644`
- Folders: `755`
- `.htaccess`: `644`

### 5. Enable SSL Certificate

1. Go to **SSL** in hPanel
2. Click **Install SSL** (Let's Encrypt is free)
3. Wait for activation (usually 5-10 minutes)
4. Force HTTPS redirect (already in .htaccess)

### 6. Update Supabase Credentials

**IMPORTANT:** Use production Supabase credentials!

In each HTML file, update:
```javascript
window.__SUPABASE_URL = 'YOUR_PRODUCTION_SUPABASE_URL';
window.__SUPABASE_ANON_KEY = 'YOUR_PRODUCTION_ANON_KEY';
```

### 7. Test Your Site

Visit your domain and test:
- [ ] Homepage loads correctly
- [ ] Dealer page works
- [ ] Admin page requires login
- [ ] Login/signup works
- [ ] HTTPS redirect works
- [ ] All assets load correctly

### 8. Database Setup

In Supabase Dashboard:
1. Go to **SQL Editor**
2. Run the table creation scripts (from DEPLOYMENT_GUIDE.md)
3. Set up password hashing triggers
4. Test database connection

### 9. Create First Admin Account

1. Visit `yourdomain.com/admin.html`
2. Click **Sign up**
3. Create your admin account
4. Test login

### 10. Final Checks

- [ ] HTTPS is working
- [ ] No console errors
- [ ] All pages load correctly
- [ ] Authentication works
- [ ] Database connection works
- [ ] Mobile responsive
- [ ] Performance is good

## 🔧 Common Issues & Solutions

### Issue: Site not loading
**Solution:** Check file permissions (644 for files, 755 for folders)

### Issue: HTTPS not working
**Solution:** 
1. Enable SSL in Hostinger hPanel
2. Wait 10-15 minutes for activation
3. Clear browser cache

### Issue: Supabase connection error
**Solution:**
1. Check credentials are correct
2. Verify Supabase project is active
3. Check CORS settings in Supabase
4. Check browser console for errors

### Issue: Admin login not working
**Solution:**
1. Check database tables exist
2. Verify password hashing is set up
3. Check browser console for errors
4. Verify sessionStorage is working

### Issue: Assets not loading
**Solution:**
1. Check file paths are correct
2. Verify assets folder is uploaded
3. Check file permissions
4. Clear browser cache

## 📞 Getting Help

- **Hostinger Support:** Available 24/7 in hPanel
- **Supabase Docs:** https://supabase.com/docs
- **Browser Console:** Press F12 to see errors

## ✅ Post-Deployment Checklist

- [ ] SSL certificate installed
- [ ] HTTPS redirect working
- [ ] All pages accessible
- [ ] Admin authentication working
- [ ] Dealer authentication working
- [ ] Database connected
- [ ] No console errors
- [ ] Mobile responsive
- [ ] Performance optimized
- [ ] Backups configured

## 🎉 You're Live!

Once everything is working:
1. Test with real users
2. Monitor for errors
3. Set up regular backups
4. Keep security updated

---

**Remember:** Security first! Don't skip password hashing!

