# 🚀 Quick Start Guide - Gym Management System

Get your gym management system up and running in 5 minutes!

## ⚡ Prerequisites

- Web browser (Chrome, Firefox, Safari, or Edge)
- Supabase account (free tier works fine)
- Text editor (VS Code recommended)

## 📋 Step-by-Step Setup

### 1️⃣ Set Up Supabase (2 minutes)

1. **Create Account**
   - Go to [supabase.com](https://supabase.com)
   - Sign up (it's free!)
   - Click "New Project"
   - Name: `gym-management`
   - Database Password: (save this!)
   - Region: Choose closest to you
   - Click "Create new project" (wait ~2 minutes)

2. **Get Your Credentials**
   - Click "Settings" (⚙️) in sidebar
   - Click "API"
   - Copy `Project URL`
   - Copy `anon public` key

3. **Create Database**
   - Click "SQL Editor" in sidebar
   - Click "New Query"
   - Open the file `docs/database-schema.sql` from this project
   - Copy ALL content
   - Paste in Supabase SQL Editor
   - Click "Run" (bottom right)
   - Wait for "Success!" message

### 2️⃣ Configure the App (1 minute)

1. **Update config.js**
   ```javascript
   // Open config.js and replace these two lines:
   SUPABASE_URL: 'paste-your-project-url-here',
   SUPABASE_ANON_KEY: 'paste-your-anon-key-here',
   ```

2. **Save the file** (Ctrl+S or Cmd+S)

### 3️⃣ Create Test Users (1 minute)

1. **In Supabase Dashboard**
   - Click "Authentication" in sidebar
   - Click "Users"
   - Click "Add user" → "Create new user"

2. **Create Admin User**
   - Email: `admin@gym.com`
   - Password: `admin123`
   - Confirm Password: `admin123`
   - Click "Create user"

3. **Set Admin Role**
   - Click "Table Editor" in sidebar
   - Select "users" table
   - Find the user you just created
   - Double-click the `role` field
   - Change to: `admin`
   - Press Enter to save

4. **Repeat for Other Users** (optional)
   - Member: `member@gym.com` / `member123` / role: `member`
   - User: `user@gym.com` / `user123` / role: `user`

### 4️⃣ Run the Application (1 minute)

**Option A: Simple (Just Open File)**
- Double-click `index.html`
- Your browser should open it
- ⚠️ Some features may not work (CORS issues)

**Option B: With Python** (Recommended)
```bash
# Open terminal in project folder
python -m http.server 8000

# Open browser and go to:
# http://localhost:8000
```

**Option C: With VS Code**
- Install "Live Server" extension
- Right-click `index.html`
- Select "Open with Live Server"

**Option D: With Node.js**
```bash
npx http-server -p 8000
# Then open: http://localhost:8000
```

### 5️⃣ Test It! (30 seconds)

1. **Login Screen Should Appear**
2. **Login with Admin**
   - Email: `admin@gym.com`
   - Password: `admin123`
3. **See Dashboard** ✅

## 🎉 You're Done!

Your gym management system is now running!

## 🔧 Troubleshooting

### ❌ "Cannot read Supabase"
**Fix**: Make sure Supabase credentials in `config.js` are correct

### ❌ "Login failed"
**Fix**: 
1. Check if user exists in Supabase Auth
2. Verify role is set in users table
3. Check browser console (F12) for errors

### ❌ "White screen"
**Fix**: 
1. Open browser console (F12)
2. Look for error messages
3. Make sure all files are present

### ❌ "CORS errors"
**Fix**: Use a local server (Python/Node) instead of opening HTML directly

## 📚 Next Steps

1. ✅ Explore the admin dashboard
2. ✅ Add sample members
3. ✅ Create test bills
4. ✅ Send notifications
5. ✅ Customize the styling
6. ✅ Deploy to production

## 🌐 Deploy to Internet

**Netlify (Easiest)**
```bash
# Drag and drop your project folder to:
# https://app.netlify.com/drop
```

**Vercel**
```bash
npm i -g vercel
vercel
```

**GitHub Pages**
1. Push code to GitHub
2. Settings → Pages
3. Select branch → Save

## 💡 Default Test Accounts

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@gym.com | admin123 |
| Member | member@gym.com | member123 |
| User | user@gym.com | user123 |

## 📖 Documentation

- **Full Setup**: `docs/SETUP.md`
- **Database Schema**: `docs/database-schema.sql`
- **Project Report**: `docs/PROJECT_REPORT.md`
- **Main README**: `README.md`

## 🆘 Need Help?

1. Check browser console for errors (F12 → Console tab)
2. Check Network tab for failed requests (F12 → Network tab)
3. Verify Supabase dashboard for data
4. Review setup steps again
5. Create GitHub issue

## 🎯 Quick Commands Reference

```bash
# Start Python server
python -m http.server 8000

# Start Node server  
npx http-server -p 8000

# Check if Python is installed
python --version

# Check if Node is installed
node --version
```

## ✨ Features Overview

### Admin Can:
- ➕ Add/Edit/Delete members
- 💰 Create and manage bills
- 📦 Manage fee packages
- 🔔 Send notifications
- 💊 Manage supplement store
- 🥗 Create diet plans
- 📊 Export reports

### Members Can:
- 📄 View their bills
- 🔔 Read notifications
- 👤 Update profile

### Users Can:
- 🔍 Search member records
- ℹ️ View gym information

---

**⏱️ Total Setup Time**: 5 minutes  
**💰 Cost**: FREE (Supabase free tier)  
**🚀 Status**: Production Ready  
**📱 Responsive**: Yes  
**🔐 Secure**: Yes  

**Happy Gym Managing! 💪🏋️‍♀️**
