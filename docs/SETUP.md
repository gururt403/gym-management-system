# Gym Management System - Setup Guide

## Complete Setup Instructions

### Step 1: Supabase Setup

1. **Create Supabase Account**
   - Go to [https://supabase.com](https://supabase.com)
   - Sign up for a free account
   - Create a new project

2. **Get Your Credentials**
   - Go to Project Settings > API
   - Copy your `Project URL`
   - Copy your `anon/public` key

3. **Run Database Schema**
   - Go to SQL Editor in Supabase dashboard
   - Copy the contents of `docs/database-schema.sql`
   - Paste and run the SQL

4. **Create Test Users**
   - Go to Authentication > Users
   - Add test users:
     - Admin: admin@gym.com (password: admin123)
     - Member: member@gym.com (password: member123)
     - User: user@gym.com (password: user123)

5. **Set User Roles**
   - After creating users, go to Table Editor > users table
   - Manually set the `role` field for each user:
     - admin@gym.com → role: 'admin'
     - member@gym.com → role: 'member'
     - user@gym.com → role: 'user'

### Step 2: Configure Application

1. **Update Configuration**
   - Open `config.js`
   - Replace the placeholder values:
   ```javascript
   SUPABASE_URL: 'YOUR_SUPABASE_URL_HERE',
   SUPABASE_ANON_KEY: 'YOUR_SUPABASE_ANON_KEY_HERE',
   ```

2. **Add Supabase Client Library**
   - The application requires Supabase JS library
   - Add this script tag to `index.html` before other scripts:
   ```html
   <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
   ```

### Step 3: Run the Application

**Option 1: Simple HTTP Server**
```bash
# Using Python 3
python -m http.server 8000

# Using PHP
php -S localhost:8000

# Using Node.js http-server
npx http-server -p 8000
```

**Option 2: VS Code Live Server**
- Install "Live Server" extension
- Right-click `index.html`
- Select "Open with Live Server"

**Option 3: Direct File Opening**
- Simply open `index.html` in your browser
- Note: Some features may not work due to CORS

### Step 4: Test the Application

1. **Login as Admin**
   - Email: admin@gym.com
   - Password: admin123
   - You should see the admin dashboard

2. **Test Different Roles**
   - Logout and login with different user credentials
   - Verify role-based access control works

3. **Check Browser Console**
   - Open Developer Tools (F12)
   - Check Console for any errors
   - Review Network tab for API calls

### Step 5: Troubleshooting

**Problem: "Supabase client not initialized"**
- Solution: Make sure Supabase CDN script is loaded before other scripts

**Problem: "Login fails"**
- Solution: Check if users exist in Supabase Auth
- Verify user roles are set in the users table

**Problem: "CORS errors"**
- Solution: Use a local server instead of opening HTML directly

**Problem: "No data showing"**
- Solution: Run the sample data inserts from the schema file

### Step 6: Deployment

**Deploy to Netlify:**
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --prod
```

**Deploy to Vercel:**
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel --prod
```

**Deploy to GitHub Pages:**
1. Push code to GitHub repository
2. Go to Settings > Pages
3. Select branch and folder
4. Save and wait for deployment

## Quick Start Commands

```bash
# Clone repository
git clone <your-repo-url>
cd gym-management-system

# Start local server
python -m http.server 8000

# Open browser
# Navigate to http://localhost:8000
```

## Environment Variables

For production, consider using environment variables:

```javascript
// config.js (production)
const CONFIG = {
    SUPABASE_URL: process.env.SUPABASE_URL || 'default_url',
    SUPABASE_ANON_KEY: process.env.SUPABASE_ANON_KEY || 'default_key',
    // ... rest of config
};
```

## Security Checklist

- [ ] Changed default Supabase credentials
- [ ] Enabled RLS (Row Level Security) on all tables
- [ ] Set up proper CORS policies
- [ ] Configured rate limiting
- [ ] Enabled HTTPS for production
- [ ] Set secure password policies
- [ ] Regular backup schedule configured

## Support

If you encounter issues:
1. Check browser console for errors
2. Review Supabase logs
3. Check network requests in DevTools
4. Verify all configuration is correct
5. Create an issue on GitHub

## Next Steps

After successful setup:
1. Customize the UI to match your gym's branding
2. Add custom features specific to your needs
3. Set up automated backups
4. Configure email notifications
5. Add analytics tracking
6. Implement payment gateway integration

---

**Last Updated:** January 16, 2026
**Version:** 1.0.0
