# Production Deployment Guide for Hostinger

## 🚀 Pre-Deployment Checklist

### 1. Security Setup

#### ⚠️ CRITICAL: Password Hashing
**Passwords are currently stored in plain text. This MUST be fixed before production!**

**Option A: Use Supabase Database Functions (Recommended)**
```sql
-- Create a function to hash passwords on insert
CREATE OR REPLACE FUNCTION hash_password()
RETURNS TRIGGER AS $$
BEGIN
  NEW.password = crypt(NEW.password, gen_salt('bf'));
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for admins table
CREATE TRIGGER hash_admin_password
  BEFORE INSERT OR UPDATE ON admins
  FOR EACH ROW
  EXECUTE FUNCTION hash_password();

-- Create trigger for dealers table
CREATE TRIGGER hash_dealer_password
  BEFORE INSERT OR UPDATE ON dealers
  FOR EACH ROW
  EXECUTE FUNCTION hash_password();
```

**Option B: Use Supabase Auth (Best Practice)**
- Migrate to Supabase Auth for proper authentication
- Handles password hashing, JWT tokens, and session management automatically

#### Environment Variables
- Move Supabase credentials to environment variables
- Never commit credentials to version control
- Use different credentials for production vs development

### 2. Database Setup

#### Required Supabase Tables

```sql
-- Admins Table
CREATE TABLE admins (
  id SERIAL PRIMARY KEY,
  full_name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL, -- Will be hashed by trigger
  active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Admin Whitelist Table (SECURITY: Only whitelisted emails can register)
CREATE TABLE admin_whitelist (
  id SERIAL PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  active BOOLEAN DEFAULT true,
  added_by TEXT, -- Email of admin who added this
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Dealers Table
CREATE TABLE dealers (
  id SERIAL PRIMARY KEY,
  full_name TEXT NOT NULL,
  email TEXT,
  phone TEXT NOT NULL,
  password TEXT NOT NULL, -- Will be hashed by trigger
  approved BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(email, phone)
);

-- Dealer Requests Table
CREATE TABLE dealer_requests (
  id SERIAL PRIMARY KEY,
  type TEXT DEFAULT 'signup',
  full_name TEXT NOT NULL,
  email TEXT,
  phone TEXT,
  identifier TEXT,
  message TEXT,
  status TEXT DEFAULT 'pending',
  note TEXT,
  updated_by TEXT, -- Tracks which admin approved/rejected (admin email)
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Products Table
CREATE TABLE products (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  discount DECIMAL(5,2) DEFAULT 0,
  min_order INTEGER DEFAULT 1,
  stock INTEGER DEFAULT 0,
  active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Orders Table
CREATE TABLE orders (
  id SERIAL PRIMARY KEY,
  dealer_name TEXT NOT NULL,
  dealer_phone TEXT NOT NULL,
  dealer_address TEXT NOT NULL,
  total DECIMAL(10,2) NOT NULL,
  status TEXT DEFAULT 'PENDING',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Order Items Table
CREATE TABLE order_items (
  id SERIAL PRIMARY KEY,
  order_id INTEGER REFERENCES orders(id) ON DELETE CASCADE,
  product_id INTEGER REFERENCES products(id),
  product_name TEXT NOT NULL,
  quantity INTEGER NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  subtotal DECIMAL(10,2) NOT NULL
);

-- Notifications Table
CREATE TABLE notifications (
  id SERIAL PRIMARY KEY,
  type TEXT NOT NULL,
  message TEXT NOT NULL,
  dealer_phone TEXT,
  order_id INTEGER,
  read BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### 3. File Structure for Hostinger

```
public_html/
├── index.html
├── dealer.html
├── admin.html
├── script.js
├── styles.css
├── assets/
│   └── logo.jpg
└── .htaccess (for security)
```

### 4. Hostinger Deployment Steps

1. **Access Hostinger Control Panel**
   - Login to hPanel
   - Go to File Manager

2. **Upload Files**
   - Upload all HTML, CSS, JS files to `public_html/`
   - Upload assets folder
   - Ensure file permissions are correct (644 for files, 755 for folders)

3. **Configure .htaccess** (See below)

4. **Update Supabase Credentials**
   - Replace Supabase URL and keys in HTML files
   - Use production Supabase project credentials

5. **Test the Deployment**
   - Visit your domain
   - Test all pages (index.html, dealer.html, admin.html)
   - Test login/signup functionality
   - Test admin authentication

### 5. Security Configuration

#### Create `.htaccess` file:

```apache
# Enable HTTPS redirect
RewriteEngine On
RewriteCond %{HTTPS} off
RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]

# Prevent directory listing
Options -Indexes

# Protect sensitive files
<FilesMatch "\.(env|log|md)$">
    Order allow,deny
    Deny from all
</FilesMatch>

# Security headers
<IfModule mod_headers.c>
    Header set X-Content-Type-Options "nosniff"
    Header set X-Frame-Options "SAMEORIGIN"
    Header set X-XSS-Protection "1; mode=block"
    Header set Referrer-Policy "strict-origin-when-cross-origin"
</IfModule>

# Cache static assets
<IfModule mod_expires.c>
    ExpiresActive On
    ExpiresByType image/jpg "access plus 1 year"
    ExpiresByType image/jpeg "access plus 1 year"
    ExpiresByType image/png "access plus 1 year"
    ExpiresByType text/css "access plus 1 month"
    ExpiresByType application/javascript "access plus 1 month"
</IfModule>
```

### 6. Post-Deployment Tasks

- [ ] Enable HTTPS/SSL certificate (Hostinger provides free SSL)
- [ ] Test all authentication flows
- [ ] Test admin login/signup
- [ ] Test dealer login/signup
- [ ] Verify Supabase connection
- [ ] Test order placement
- [ ] Test admin approval workflow
- [ ] Set up regular backups
- [ ] Monitor error logs

### 7. Production Security Checklist

- [ ] Passwords are hashed (use database triggers or Supabase Auth)
- [ ] HTTPS is enabled
- [ ] Supabase credentials are production keys
- [ ] Session expiration is working (24 hours)
- [ ] No sensitive data in localStorage
- [ ] Error messages don't expose sensitive info
- [ ] Admin page requires authentication
- [ ] CORS is properly configured in Supabase
- [ ] Database has proper indexes
- [ ] Regular backups are configured

### 8. Monitoring & Maintenance

- Set up Supabase monitoring
- Enable error logging
- Regular security updates
- Monitor database usage
- Review access logs

## 🔒 Security Best Practices

1. **Never store passwords in plain text**
2. **Use HTTPS everywhere**
3. **Implement rate limiting** (Supabase has built-in)
4. **Regular security audits**
5. **Keep dependencies updated**
6. **Use Content Security Policy (CSP)**
7. **Implement proper error handling**
8. **Log security events**

## 📞 Support

For issues:
- Check browser console (F12)
- Check Supabase dashboard logs
- Review Hostinger error logs
- Contact Supabase support if needed

## 🎯 Next Steps

1. Implement password hashing (CRITICAL)
2. Set up production Supabase project
3. Configure environment variables
4. Deploy to Hostinger
5. Test thoroughly
6. Go live!

---

**⚠️ IMPORTANT: Do not deploy without implementing password hashing!**

