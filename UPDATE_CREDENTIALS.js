/**
 * Quick Script to Update Supabase Credentials
 * 
 * HOW TO USE:
 * 1. Open this file
 * 2. Replace OLD_URL and OLD_KEY with your current values
 * 3. Replace NEW_URL and NEW_KEY with your new Supabase credentials
 * 4. Save this file
 * 5. Run: node UPDATE_CREDENTIALS.js
 * 
 * This will update all HTML files automatically!
 */

const fs = require('fs');
const path = require('path');

// ============================================
// UPDATE THESE VALUES
// ============================================

// Your OLD credentials (current values in files)
const OLD_URL = 'https://wgknnkxfgmkfgwapmnlp.supabase.co';
const OLD_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indna25ua3hmZ21rZmd3YXBtbmxwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM1NDI5ODMsImV4cCI6MjA3OTExODk4M30.65dzy4NY6nN6SU2NXQeu5WhPkby4zig9rUAFCBc7UTo';

// Your NEW credentials (from Supabase Settings → API)
const NEW_URL = 'YOUR_NEW_PROJECT_URL_HERE';  // e.g., 'https://abc123xyz.supabase.co'
const NEW_KEY = 'YOUR_NEW_ANON_KEY_HERE';     // e.g., 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...'

// ============================================
// Files to update
// ============================================
const filesToUpdate = [
  'index.html',
  'dealer.html',
  'dealer-cart.html',
  'dealer-dashboard.html',
  'dealer-orders.html',
  'dealer-notifications.html',
  'dealer-products.html',
  'admin.html',
  'admin-dashboard.html',
  'admin-orders.html',
  'admin-preview.html'
];

// ============================================
// Update function
// ============================================
function updateCredentials() {
  if (NEW_URL === 'YOUR_NEW_PROJECT_URL_HERE' || NEW_KEY === 'YOUR_NEW_ANON_KEY_HERE') {
    console.error('❌ ERROR: Please update NEW_URL and NEW_KEY in this file first!');
    return;
  }

  let updatedCount = 0;
  let errorCount = 0;

  filesToUpdate.forEach(file => {
    const filePath = path.join(__dirname, file);
    
    if (!fs.existsSync(filePath)) {
      console.warn(`⚠️  File not found: ${file}`);
      errorCount++;
      return;
    }

    try {
      let content = fs.readFileSync(filePath, 'utf8');
      const originalContent = content;
      
      // Replace URL
      content = content.replace(new RegExp(OLD_URL.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'), NEW_URL);
      
      // Replace KEY
      content = content.replace(new RegExp(OLD_KEY.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'), NEW_KEY);
      
      if (content !== originalContent) {
        fs.writeFileSync(filePath, content, 'utf8');
        console.log(`✅ Updated: ${file}`);
        updatedCount++;
      } else {
        console.log(`ℹ️  No changes needed: ${file}`);
      }
    } catch (error) {
      console.error(`❌ Error updating ${file}:`, error.message);
      errorCount++;
    }
  });

  console.log('\n===========================================');
  console.log(`✅ Successfully updated: ${updatedCount} files`);
  if (errorCount > 0) {
    console.log(`⚠️  Errors: ${errorCount} files`);
  }
  console.log('===========================================');
  console.log('\n🎉 Done! All files have been updated.');
  console.log('💡 Tip: Test by opening dealer.html in browser');
}

// Run the update
updateCredentials();

