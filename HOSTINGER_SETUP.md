# Quick Hostinger Setup Guide

## 🚀 Quick Answer: YES, you can host on Hostinger!

### Two Options:

#### **Option 1: Shared Hosting (Easiest & Cheapest)**
- ✅ Frontend: Upload HTML/CSS/JS files to `public_html`
- ❌ Backend: Hostinger shared hosting doesn't support Java/Spring Boot
- ✅ Database: MySQL available via cPanel
- 💡 **Solution**: Host backend separately on Railway/Render (free tiers available)

#### **Option 2: VPS Hosting (Full Control)**
- ✅ Frontend: Upload to `public_html` or use Nginx
- ✅ Backend: Deploy Spring Boot JAR
- ✅ Database: MySQL included
- 💰 Cost: Higher (~$5-10/month)

---

## 📋 Step-by-Step: Shared Hosting + Free Backend

### Step 1: Build Backend JAR
```bash
# Windows
build-for-production.bat

# Mac/Linux
chmod +x build-for-production.sh
./build-for-production.sh
```

### Step 2: Deploy Backend to Railway (Free)
1. Go to [railway.app](https://railway.app) and sign up
2. Create new project → "Deploy from GitHub" or "Empty Project"
3. Upload your JAR file or connect GitHub repo
4. Set environment variables:
   ```
   DB_URL=jdbc:mysql://your-hostinger-mysql-host:3306/prakruthi_dealer
   DB_USERNAME=your_db_username
   DB_PASSWORD=your_db_password
   SPRING_PROFILES_ACTIVE=prod
   CORS_ALLOWED_ORIGINS=https://yourdomain.com,https://www.yourdomain.com
   ```
5. Railway will give you a URL like: `https://your-app.railway.app`

### Step 3: Deploy Frontend to Hostinger
1. Log into Hostinger cPanel
2. Go to **File Manager** → `public_html` folder
3. Upload these files:
   - `index.html`
   - `dealer.html`
   - `admin.html`
   - `script.js`
   - `styles.css`
   - `assets/` folder

### Step 4: Update Frontend API URL
Before uploading, edit `script.js` line 648:
```javascript
const API_BASE_URL = window.__PRAKRUTHI_API_BASE_URL || 'https://your-app.railway.app';
```

Or add this in `index.html` before `script.js`:
```html
<script>
  window.__PRAKRUTHI_API_BASE_URL = 'https://your-app.railway.app';
</script>
```

### Step 5: Setup MySQL Database
1. In Hostinger cPanel → **MySQL Databases**
2. Create database: `prakruthi_dealer`
3. Create user and grant all privileges
4. Note the connection details (hostname, username, password)
5. Use these in Railway environment variables

---

## 📋 Step-by-Step: VPS Hosting (Full Stack)

### Step 1: Build JAR (same as above)

### Step 2: Upload to VPS
1. Connect via SFTP (FileZilla, WinSCP)
2. Upload JAR to: `/home/your-username/app/`

### Step 3: Create Systemd Service
SSH into VPS and run:
```bash
sudo nano /etc/systemd/system/prakruthi-backend.service
```

Paste:
```ini
[Unit]
Description=Prakruthi Backend Service
After=network.target

[Service]
Type=simple
User=your-username
WorkingDirectory=/home/your-username/app
ExecStart=/usr/bin/java -jar -Dspring.profiles.active=prod /home/your-username/app/prakruthi-backend-0.0.1-SNAPSHOT.jar
Restart=always
Environment="DB_URL=jdbc:mysql://localhost:3306/prakruthi_dealer"
Environment="DB_USERNAME=your_db_user"
Environment="DB_PASSWORD=your_db_password"
Environment="CORS_ALLOWED_ORIGINS=https://yourdomain.com,https://www.yourdomain.com"

[Install]
WantedBy=multi-user.target
```

Save and run:
```bash
sudo systemctl daemon-reload
sudo systemctl enable prakruthi-backend
sudo systemctl start prakruthi-backend
sudo systemctl status prakruthi-backend
```

### Step 4: Deploy Frontend
Same as Step 3 in Shared Hosting section above.

### Step 5: Setup Nginx (Optional)
If you want `api.yourdomain.com`:
```nginx
server {
    listen 80;
    server_name api.yourdomain.com;
    
    location / {
        proxy_pass http://localhost:8080;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

---

## 🔧 Configuration Checklist

- [ ] Backend JAR built successfully
- [ ] MySQL database created in Hostinger
- [ ] Environment variables set (DB_URL, DB_USERNAME, DB_PASSWORD)
- [ ] CORS_ALLOWED_ORIGINS includes your frontend domain
- [ ] Frontend `script.js` updated with backend URL
- [ ] SSL certificate installed (HTTPS)
- [ ] Test API: `https://your-backend-url/api/products`

---

## 🆘 Common Issues

**Backend won't start:**
- Check Java version: `java -version` (need Java 17+)
- Check database connection string format
- Verify MySQL hostname (not always `localhost`)

**CORS errors:**
- Update `CORS_ALLOWED_ORIGINS` environment variable
- Include both `https://yourdomain.com` and `https://www.yourdomain.com`

**Database connection fails:**
- Verify MySQL hostname in Hostinger cPanel
- Check firewall allows MySQL port (3306)
- Test connection with MySQL client first

---

## 💰 Cost Estimate

**Shared Hosting + Railway:**
- Hostinger Shared: ~$2-4/month
- Railway Free Tier: $0 (500 hours/month)
- **Total: ~$2-4/month**

**VPS Hosting:**
- Hostinger VPS: ~$5-10/month
- **Total: ~$5-10/month**

---

## ✅ Recommended: Start with Shared + Railway

1. Cheaper
2. Easier setup
3. Railway handles backend deployment automatically
4. Can upgrade to VPS later if needed

