# System Architecture - Gym Management System

## 🏗️ High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                         USER LAYER                          │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │  Admin   │  │  Member  │  │   User   │  │ Browser  │   │
│  └────┬─────┘  └────┬─────┘  └────┬─────┘  └────┬─────┘   │
└───────┼─────────────┼─────────────┼─────────────┼──────────┘
        │             │             │             │
        └─────────────┴─────────────┴─────────────┘
                          │
        ┌─────────────────▼─────────────────┐
        │    PRESENTATION LAYER (UI)        │
        │  ┌──────────────────────────┐     │
        │  │   index.html             │     │
        │  │   styles/                │     │
        │  │   └─ main.css            │     │
        │  │   └─ components.css      │     │
        │  └──────────────────────────┘     │
        └─────────────────┬──────────────────┘
                          │
        ┌─────────────────▼─────────────────┐
        │   APPLICATION LAYER (Logic)       │
        │  ┌──────────────────────────┐     │
        │  │   js/                    │     │
        │  │   ├─ app.js (Entry)      │     │
        │  │   ├─ router.js           │     │
        │  │   ├─ config.js           │     │
        │  │   │                      │     │
        │  │   ├─ views/              │     │
        │  │   │  ├─ login.js         │     │
        │  │   │  ├─ admin-dash.js    │     │
        │  │   │  ├─ member-dash.js   │     │
        │  │   │  └─ user-dash.js     │     │
        │  │   │                      │     │
        │  │   ├─ components/         │     │
        │  │   │  ├─ toast.js         │     │
        │  │   │  ├─ modal.js         │     │
        │  │   │  └─ loader.js        │     │
        │  │   │                      │     │
        │  │   └─ utils/              │     │
        │  │      ├─ logger.js        │     │
        │  │      ├─ validator.js     │     │
        │  │      ├─ helpers.js       │     │
        │  │      └─ storage.js       │     │
        │  └──────────────────────────┘     │
        └─────────────────┬──────────────────┘
                          │
        ┌─────────────────▼─────────────────┐
        │     SERVICE LAYER (API)           │
        │  ┌──────────────────────────┐     │
        │  │   js/services/           │     │
        │  │   ├─ supabase.js         │     │
        │  │   ├─ auth.js             │     │
        │  │   ├─ members.js          │     │
        │  │   ├─ bills.js            │     │
        │  │   ├─ packages.js         │     │
        │  │   ├─ notifications.js    │     │
        │  │   ├─ supplements.js      │     │
        │  │   ├─ diet.js             │     │
        │  │   └─ reports.js          │     │
        │  └──────────────────────────┘     │
        └─────────────────┬──────────────────┘
                          │
        ┌─────────────────▼─────────────────┐
        │   DATA LAYER (Supabase)           │
        │  ┌──────────────────────────┐     │
        │  │   Supabase Platform      │     │
        │  │   ├─ Auth                │     │
        │  │   ├─ PostgreSQL DB       │     │
        │  │   ├─ Row Level Security  │     │
        │  │   └─ Real-time           │     │
        │  └──────────────────────────┘     │
        └───────────────────────────────────┘
```

---

## 🔄 Data Flow Diagram

```
┌─────────┐
│  User   │
└────┬────┘
     │
     │ 1. Action (Login, CRUD, etc.)
     ▼
┌─────────────┐
│  View       │ ◄──────┐
│  (UI Layer) │        │
└────┬────────┘        │
     │                 │ 8. Update UI
     │ 2. Call View    │
     │    Method       │
     ▼                 │
┌─────────────┐        │
│  Component  │        │
│  (Modal,    │        │
│   Toast)    │        │
└────┬────────┘        │
     │                 │
     │ 3. Validate     │
     ▼                 │
┌─────────────┐        │
│  Validator  │        │
│  (Utils)    │        │
└────┬────────┘        │
     │                 │
     │ 4. Log Action   │
     ▼                 │
┌─────────────┐        │
│  Logger     │        │
│  (Utils)    │        │
└────┬────────┘        │
     │                 │
     │ 5. Service Call │
     ▼                 │
┌─────────────┐        │
│  Service    │        │
│  (API)      │        │
└────┬────────┘        │
     │                 │
     │ 6. DB Query     │
     ▼                 │
┌─────────────┐        │
│  Supabase   │        │
│  (Database) │        │
└────┬────────┘        │
     │                 │
     │ 7. Response     │
     └─────────────────┘
```

---

## 🔐 Authentication Flow

```
┌─────────────┐
│ Login Page  │
└──────┬──────┘
       │
       │ 1. User enters credentials
       ▼
┌─────────────┐
│  Validator  │
└──────┬──────┘
       │
       │ 2. Validate email & password
       ▼
┌─────────────┐
│ Auth Service│
└──────┬──────┘
       │
       │ 3. Call Supabase Auth
       ▼
┌─────────────┐
│  Supabase   │
└──────┬──────┘
       │
       │ 4. Verify credentials
       ▼
┌─────────────┐
│ Query Users │
│    Table    │
└──────┬──────┘
       │
       │ 5. Get user role
       ▼
┌─────────────┐
│   Storage   │
└──────┬──────┘
       │
       │ 6. Store session & user
       ▼
┌─────────────┐
│   Router    │
└──────┬──────┘
       │
       │ 7. Navigate by role
       ▼
┌─────────────────┐
│ Admin Dashboard │
│   OR            │
│ Member Dashboard│
│   OR            │
│ User Dashboard  │
└─────────────────┘
```

---

## 🗃️ Database Schema Relationships

```
┌──────────┐
│  users   │
└────┬─────┘
     │
     │ 1:1
     │
┌────▼──────┐
│  members  │
└────┬──────┘
     │
     ├──────────────┐
     │              │
     │ 1:N          │ M:N
     │              │
┌────▼──────┐  ┌───▼───────────┐
│   bills   │  │ notifications │
└────┬──────┘  └───────────────┘
     │
     │ N:1
     │
┌────▼──────┐
│ packages  │
└───────────┘

┌─────────────┐
│ diet_plans  │ ───┐
└─────────────┘    │
                   │ N:1
┌─────────────┐    │
│ supplements │    │
└─────────────┘    │
                   │
              ┌────▼──────┐
              │  members  │
              └───────────┘
```

---

## 🎭 Component Architecture

```
┌──────────────────────────────────────┐
│          App Component               │
│  ┌────────────────────────────────┐  │
│  │         Router                 │  │
│  └────────┬───────────────────────┘  │
│           │                           │
│  ┌────────▼───────────────────────┐  │
│  │    View Components             │  │
│  │  ┌──────────┐  ┌──────────┐   │  │
│  │  │  Login   │  │  Admin   │   │  │
│  │  └──────────┘  └──────────┘   │  │
│  │  ┌──────────┐  ┌──────────┐   │  │
│  │  │  Member  │  │  User    │   │  │
│  │  └──────────┘  └──────────┘   │  │
│  └────────┬───────────────────────┘  │
│           │                           │
│  ┌────────▼───────────────────────┐  │
│  │   Reusable Components          │  │
│  │  ┌──────┐ ┌──────┐ ┌────────┐ │  │
│  │  │Toast │ │Modal │ │ Loader │ │  │
│  │  └──────┘ └──────┘ └────────┘ │  │
│  └────────────────────────────────┘  │
└──────────────────────────────────────┘
```

---

## 📊 Module Dependencies

```
App.js
  │
  ├─► Router.js
  │     │
  │     ├─► Login View
  │     ├─► Admin View
  │     ├─► Member View
  │     └─► User View
  │
  ├─► Auth Service
  │     │
  │     └─► Supabase Service
  │
  ├─► Components
  │     ├─► Toast
  │     ├─► Modal
  │     └─► Loader
  │
  └─► Utils
        ├─► Logger
        ├─► Validator
        ├─► Helpers
        └─► Storage
```

---

## 🔒 Security Layers

```
┌─────────────────────────────────────────┐
│  Layer 1: Client-Side Validation       │
│  ├─ Input validation                   │
│  ├─ XSS sanitization                   │
│  └─ CSRF token checking                │
└────────────┬────────────────────────────┘
             │
┌────────────▼────────────────────────────┐
│  Layer 2: Authentication                │
│  ├─ JWT token verification             │
│  ├─ Session management                 │
│  └─ Password hashing                   │
└────────────┬────────────────────────────┘
             │
┌────────────▼────────────────────────────┐
│  Layer 3: Authorization                 │
│  ├─ Role-based access control          │
│  ├─ Resource permissions               │
│  └─ API endpoint protection            │
└────────────┬────────────────────────────┘
             │
┌────────────▼────────────────────────────┐
│  Layer 4: Database Security (RLS)       │
│  ├─ Row-level security policies        │
│  ├─ SQL injection prevention           │
│  └─ Encrypted connections              │
└─────────────────────────────────────────┘
```

---

## 📱 Responsive Design Breakpoints

```
┌─────────────────────────────────────┐
│  Desktop (1920px+)                  │
│  ┌────────┬──────────────────────┐  │
│  │ Side   │   Main Content       │  │
│  │ bar    │                      │  │
│  │ 260px  │   Rest of width      │  │
│  └────────┴──────────────────────┘  │
└─────────────────────────────────────┘

┌─────────────────────────────────────┐
│  Tablet (768px - 1919px)            │
│  ┌────────┬──────────────────────┐  │
│  │ Side   │   Main Content       │  │
│  │ bar    │                      │  │
│  │ 260px  │   Rest of width      │  │
│  └────────┴──────────────────────┘  │
└─────────────────────────────────────┘

┌─────────────────────────────────────┐
│  Mobile (<768px)                    │
│  ┌──────────────────────────────┐   │
│  │ ☰ (Hamburger Menu)           │   │
│  └──────────────────────────────┘   │
│  ┌──────────────────────────────┐   │
│  │                              │   │
│  │   Main Content (Full Width)  │   │
│  │                              │   │
│  └──────────────────────────────┘   │
│                                     │
│  Sidebar hidden by default          │
│  (slides in when menu clicked)      │
└─────────────────────────────────────┘
```

---

## 🔄 State Management

```
┌────────────────────────────────────┐
│     Application State              │
│  ┌──────────────────────────────┐  │
│  │  Session Storage             │  │
│  │  └─ Temporary data           │  │
│  └──────────────────────────────┘  │
│  ┌──────────────────────────────┐  │
│  │  Local Storage               │  │
│  │  ├─ User session             │  │
│  │  ├─ Auth token               │  │
│  │  └─ Logs                     │  │
│  └──────────────────────────────┘  │
│  ┌──────────────────────────────┐  │
│  │  In-Memory State             │  │
│  │  ├─ Current user             │  │
│  │  ├─ Current view             │  │
│  │  └─ Cached data              │  │
│  └──────────────────────────────┘  │
└────────────────────────────────────┘
```

---

## 📈 Performance Optimization Strategy

```
┌─────────────────────────────────────┐
│  Frontend Optimizations             │
│  ├─ Lazy loading                    │
│  ├─ Debouncing                      │
│  ├─ Caching                         │
│  └─ Minification                    │
└────────────┬────────────────────────┘
             │
┌────────────▼────────────────────────┐
│  Network Optimizations              │
│  ├─ CDN for static assets           │
│  ├─ Compression                     │
│  └─ Request batching                │
└────────────┬────────────────────────┘
             │
┌────────────▼────────────────────────┐
│  Database Optimizations             │
│  ├─ Indexing                        │
│  ├─ Query optimization              │
│  └─ Connection pooling              │
└─────────────────────────────────────┘
```

---

This architecture provides:
- ✅ Clear separation of concerns
- ✅ Scalable structure
- ✅ Easy maintenance
- ✅ Security at multiple layers
- ✅ Performance optimization
- ✅ Responsive design
- ✅ State management
