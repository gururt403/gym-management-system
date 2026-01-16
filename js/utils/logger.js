/**
 * Logger Utility
 * Centralized logging system for the application
 * Logs all actions with timestamps and levels
 */

class Logger {
    constructor() {
        this.logs = [];
        this.maxLogs = 1000;
        this.loadLogs();
    }

    /**
     * Format log entry with timestamp
     */
    formatLog(level, message, data = null) {
        const timestamp = new Date().toISOString();
        const logEntry = {
            timestamp,
            level,
            message,
            data,
            userAgent: navigator.userAgent,
            url: window.location.href
        };
        return logEntry;
    }

    /**
     * Add log to storage
     */
    addLog(logEntry) {
        this.logs.push(logEntry);
        
        // Limit logs to maxLogs
        if (this.logs.length > this.maxLogs) {
            this.logs = this.logs.slice(-this.maxLogs);
        }
        
        this.saveLogs();
    }

    /**
     * Save logs to localStorage
     */
    saveLogs() {
        try {
            localStorage.setItem('gym_logs', JSON.stringify(this.logs));
        } catch (error) {
            console.error('Failed to save logs:', error);
        }
    }

    /**
     * Load logs from localStorage
     */
    loadLogs() {
        try {
            const savedLogs = localStorage.getItem('gym_logs');
            if (savedLogs) {
                this.logs = JSON.parse(savedLogs);
            }
        } catch (error) {
            console.error('Failed to load logs:', error);
            this.logs = [];
        }
    }

    /**
     * Log info message
     */
    info(message, data = null) {
        const level = (typeof CONFIG !== 'undefined' && CONFIG.LOG_LEVELS) ? CONFIG.LOG_LEVELS.INFO : 'info';
        const logEntry = this.formatLog(level, message, data);
        this.addLog(logEntry);
        console.log(`[INFO] ${message}`, data || '');
    }

    /**
     * Log warning message
     */
    warn(message, data = null) {
        const level = (typeof CONFIG !== 'undefined' && CONFIG.LOG_LEVELS) ? CONFIG.LOG_LEVELS.WARN : 'warn';
        const logEntry = this.formatLog(level, message, data);
        this.addLog(logEntry);
        console.warn(`[WARN] ${message}`, data || '');
    }

    /**
     * Log error message
     */
    error(message, data = null) {
        const level = (typeof CONFIG !== 'undefined' && CONFIG.LOG_LEVELS) ? CONFIG.LOG_LEVELS.ERROR : 'error';
        const logEntry = this.formatLog(level, message, data);
        this.addLog(logEntry);
        console.error(`[ERROR] ${message}`, data || '');
    }

    /**
     * Log debug message
     */
    debug(message, data = null) {
        const level = (typeof CONFIG !== 'undefined' && CONFIG.LOG_LEVELS) ? CONFIG.LOG_LEVELS.DEBUG : 'debug';
        const logEntry = this.formatLog(level, message, data);
        this.addLog(logEntry);
        console.debug(`[DEBUG] ${message}`, data || '');
    }

    /**
     * Log success message
     */
    success(message, data = null) {
        const level = (typeof CONFIG !== 'undefined' && CONFIG.LOG_LEVELS) ? CONFIG.LOG_LEVELS.INFO : 'info';
        const logEntry = this.formatLog(level, message, data);
        this.addLog(logEntry);
        console.log(`[SUCCESS] ${message}`, data || '');
    }

    /**
     * Get all logs
     */
    getLogs(level = null) {
        if (level) {
            return this.logs.filter(log => log.level === level);
        }
        return this.logs;
    }

    /**
     * Clear all logs
     */
    clearLogs() {
        this.logs = [];
        this.saveLogs();
        this.info('Logs cleared');
    }

    /**
     * Export logs as JSON
     */
    exportLogs() {
        const dataStr = JSON.stringify(this.logs, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `gym-logs-${new Date().toISOString()}.json`;
        link.click();
        URL.revokeObjectURL(url);
        this.info('Logs exported');
    }
}

// Create global logger instance
const logger = new Logger();
