/**
 * Toast Component
 * Display toast notifications to users
 */

const Toast = {
    container: null,

    /**
     * Initialize toast container
     */
    init() {
        this.container = document.getElementById('toast-container');
        if (!this.container) {
            this.container = document.createElement('div');
            this.container.id = 'toast-container';
            document.body.appendChild(this.container);
        }
    },

    /**
     * Show toast notification
     */
    show(message, type = 'info', title = null, duration = null) {
        if (!this.container) {
            this.init();
        }

        // Use default duration if not specified
        if (duration === null) {
            duration = (typeof CONFIG !== 'undefined' && CONFIG.TOAST_DURATION) ? CONFIG.TOAST_DURATION : 3000;
        }

        const toast = document.createElement('div');
        toast.className = `toast ${type}`;

        const icons = {
            success: 'fa-check-circle',
            error: 'fa-exclamation-circle',
            warning: 'fa-exclamation-triangle',
            info: 'fa-info-circle'
        };

        toast.innerHTML = `
            <i class="fas ${icons[type]} toast-icon"></i>
            <div class="toast-content">
                ${title ? `<div class="toast-title">${title}</div>` : ''}
                <div class="toast-message">${message}</div>
            </div>
            <button class="toast-close" onclick="this.parentElement.remove()">
                <i class="fas fa-times"></i>
            </button>
        `;

        this.container.appendChild(toast);

        // Auto remove after duration
        if (duration > 0) {
            setTimeout(() => {
                if (toast.parentElement) {
                    toast.remove();
                }
            }, duration);
        }

        logger.info('Toast shown', { type, message, title });
    },

    /**
     * Show success toast
     */
    success(message, title = 'Success') {
        this.show(message, 'success', title);
    },

    /**
     * Show error toast
     */
    error(message, title = 'Error') {
        this.show(message, 'error', title);
    },

    /**
     * Show warning toast
     */
    warning(message, title = 'Warning') {
        this.show(message, 'warning', title);
    },

    /**
     * Show info toast
     */
    info(message, title = null) {
        this.show(message, 'info', title);
    },

    /**
     * Clear all toasts
     */
    clearAll() {
        if (this.container) {
            this.container.innerHTML = '';
        }
    }
};
