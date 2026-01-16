# Gym Management System

A comprehensive digital gym management system built with HTML, CSS, JavaScript, and Supabase. This system eliminates paper receipts, provides automated notifications, and streamlines gym operations.

## 🌟 Features

### Admin Module
- ✅ Member Management (Add, Update, Delete)
- 💰 Bill Creation and Management
- 📦 Fee Package Assignment
- 🔔 Notification System (Monthly reminders, announcements)
- 📊 Report Export (PDF/CSV)
- 💊 Supplement Store Management
- 🥗 Diet Plan Management
- 📈 Dashboard with Analytics

### Member Module
- 📄 View Bill Receipts (Digital)
- 🔔 View Notifications
- 💳 Payment History
- 👤 Profile Management

### User Module (Public View)
- 🔍 Search Member Records
- 📋 View Gym Details
- ℹ️ Public Information Access

## 🏗️ Architecture

### Project Structure
```
gym-management-system/
├── index.html              # Main HTML file
├── config.js               # Application configuration
├── styles/
│   ├── main.css           # Main styles
│   └── components.css     # Component styles
├── js/
│   ├── utils/
│   │   ├── logger.js      # Logging system
│   │   ├── validator.js   # Input validation
│   │   ├── helpers.js     # Helper functions
│   │   └── storage.js     # Storage wrapper
│   ├── services/
│   │   ├── supabase.js    # Supabase client
│   │   ├── auth.js        # Authentication
│   │   ├── members.js     # Member operations
│   │   ├── bills.js       # Bill operations
│   │   ├── packages.js    # Package operations
│   │   ├── notifications.js # Notification operations
│   │   ├── supplements.js  # Supplement operations
│   │   ├── diet.js        # Diet operations
│   │   └── reports.js     # Report generation
│   ├── components/
│   │   ├── toast.js       # Toast notifications
│   │   ├── modal.js       # Modal dialogs
│   │   └── loader.js      # Loading indicator
│   ├── views/
│   │   ├── login.js       # Login view
│   │   ├── admin-dashboard.js    # Admin dashboard
│   │   ├── member-dashboard.js   # Member dashboard
│   │   └── user-dashboard.js     # User dashboard
│   ├── router.js          # Client-side routing
│   └── app.js             # Main application
├── docs/
│   ├── database-schema.sql    # Supabase schema
│   └── API.md                 # API documentation
└── README.md

```

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Supabase account ([Create free account](https://supabase.com))
- Basic understanding of HTML, CSS, JavaScript

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/gym-management-system.git
   cd gym-management-system
   ```

2. **Set up Supabase**
   - Create a new project on [Supabase](https://supabase.com)
   - Copy your project URL and anon key
   - Run the SQL schema from `docs/database-schema.sql` in the SQL Editor

3. **Configure the application**
   - Open `config.js`
   - Replace the Supabase credentials:
     ```javascript
     SUPABASE_URL: 'your_supabase_project_url',
     SUPABASE_ANON_KEY: 'your_supabase_anon_key',
     ```

4. **Run the application**
   - Open `index.html` in your browser, OR
   - Use a local server (recommended):
     ```bash
     # Using Python
     python -m http.server 8000
     
     # Using Node.js (http-server)
     npx http-server -p 8000
     ```
   - Navigate to `http://localhost:8000`

### Default Credentials

After running the schema, create users through Supabase Auth:

**Admin:**
- Email: admin@gym.com
- Password: admin123
- Role: admin

**Member:**
- Email: member@gym.com
- Password: member123
- Role: member

**User:**
- Email: user@gym.com
- Password: user123
- Role: user

## 📊 Database Schema

### Tables

1. **users** - User authentication and roles
2. **members** - Gym member information
3. **packages** - Fee packages (monthly, quarterly, etc.)
4. **bills** - Payment bills and receipts
5. **notifications** - System notifications
6. **supplements** - Supplement store items
7. **diet_plans** - Nutrition and diet plans
8. **logs** - System activity logs

### Relationships
- users → members (one-to-one)
- members → bills (one-to-many)
- members → notifications (many-to-many)
- packages → bills (one-to-many)

## 🔐 Security Features

- **Authentication:** Supabase Auth with JWT tokens
- **Authorization:** Role-based access control (RBAC)
- **Input Validation:** Client and server-side validation
- **XSS Protection:** HTML sanitization
- **SQL Injection Prevention:** Supabase parameterized queries
- **Data Encryption:** HTTPS for all connections

## 📝 Logging System

All operations are logged with:
- Timestamp
- Log level (INFO, WARN, ERROR, DEBUG)
- User action
- Request/Response data
- Error details

Logs are stored in localStorage and can be exported as JSON.

## 🧪 Testing

### Manual Test Cases

#### Authentication
- ✅ Login with valid credentials
- ✅ Login with invalid credentials
- ✅ Logout functionality
- ✅ Session persistence

#### Admin Operations
- ✅ Add new member
- ✅ Update member details
- ✅ Delete member
- ✅ Create bill
- ✅ Assign package
- ✅ Send notification
- ✅ Export report

#### Member Operations
- ✅ View bills
- ✅ View notifications
- ✅ Update profile

#### User Operations
- ✅ Search records
- ✅ View details

## 🎨 Design Principles

### Code Quality
- **Modular:** Separate concerns (utilities, services, components, views)
- **Reusable:** DRY principle throughout
- **Maintainable:** Clear naming conventions and comments
- **Testable:** Functions are pure and isolated
- **Portable:** Works across all modern browsers

### Performance Optimization
- **Lazy Loading:** Load data on demand
- **Caching:** Cache frequently accessed data
- **Debouncing:** Optimize search and input handlers
- **Minification:** Compress assets for production
- **CDN:** Use CDN for external libraries

## 🌐 Deployment

### Option 1: Netlify
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --prod
```

### Option 2: Vercel
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel --prod
```

### Option 3: GitHub Pages
```bash
# Push to GitHub
git add .
git commit -m "Initial commit"
git push origin main

# Enable GitHub Pages in repository settings
```

## 📈 Future Enhancements

- 🎯 Attendance tracking with QR codes
- 📱 Progressive Web App (PWA)
- 📧 Email notifications
- 💬 SMS notifications
- 📊 Advanced analytics dashboard
- 🏋️ Workout tracking
- 👥 Personal trainer booking
- 🎓 Class scheduling
- 💪 Fitness challenges
- 🏆 Member leaderboard

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Your Name**
- GitHub: [@yourusername](https://github.com/yourusername)
- Email: your.email@example.com

## 🙏 Acknowledgments

- [Supabase](https://supabase.com) - Backend as a Service
- [Font Awesome](https://fontawesome.com) - Icons
- [Google Fonts](https://fonts.google.com) - Typography

## 📞 Support

For support, email your.email@example.com or create an issue in the GitHub repository.

## 🔄 Version History

- **v1.0.0** (2026-01-16)
  - Initial release
  - Core features implemented
  - Admin, Member, and User modules
  - Digital receipt system
  - Notification system
  - Logging system

---

**Made with ❤️ for the fitness community**
