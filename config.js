/**
 * Application Configuration
 * Central configuration file for the Gym Management System
 */

const CONFIG = {
    // Application Settings
    APP_NAME: 'Gym Management System',
    APP_VERSION: '1.0.0',
    DEMO_MODE: true,
    
    // User Roles
    ROLES: {
        ADMIN: 'admin',
        MEMBER: 'member',
        USER: 'user'
    },
    
    // Fee Package Types
    PACKAGE_TYPES: {
        MONTHLY: 'monthly',
        QUARTERLY: 'quarterly',
        HALF_YEARLY: 'half_yearly',
        YEARLY: 'yearly'
    },
    
    // Bill Status
    BILL_STATUS: {
        PENDING: 'pending',
        PAID: 'paid',
        OVERDUE: 'overdue',
        CANCELLED: 'cancelled'
    },
    
    // Notification Types
    NOTIFICATION_TYPES: {
        FEE_REMINDER: 'fee_reminder',
        PAYMENT_RECEIVED: 'payment_received',
        GYM_CLOSED: 'gym_closed',
        ANNOUNCEMENT: 'announcement'
    },
    
    // Logging Levels
    LOG_LEVELS: {
        INFO: 'info',
        WARN: 'warn',
        ERROR: 'error',
        DEBUG: 'debug'
    },
    
    // Toast Duration
    TOAST_DURATION: 3000,
    
    // Pagination
    DEFAULT_PAGE_SIZE: 10,
    
    // Date Format
    DATE_FORMAT: 'YYYY-MM-DD',
    DATETIME_FORMAT: 'YYYY-MM-DD HH:mm:ss'
};

// Freeze config to prevent modifications
Object.freeze(CONFIG);
