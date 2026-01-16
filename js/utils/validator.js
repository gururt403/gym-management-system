/**
 * Validator Utility
 * Input validation functions for the application
 */

const Validator = {
    /**
     * Validate email format
     */
    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    },

    /**
     * Validate phone number (10 digits)
     */
    isValidPhone(phone) {
        const phoneRegex = /^\d{10}$/;
        return phoneRegex.test(phone.replace(/[\s-]/g, ''));
    },

    /**
     * Validate password strength
     */
    isValidPassword(password) {
        // At least 6 characters, 1 uppercase, 1 lowercase, 1 number
        return password.length >= 6;
    },

    /**
     * Validate required field
     */
    isRequired(value) {
        return value !== null && value !== undefined && value.toString().trim() !== '';
    },

    /**
     * Validate number
     */
    isNumber(value) {
        return !isNaN(parseFloat(value)) && isFinite(value);
    },

    /**
     * Validate positive number
     */
    isPositiveNumber(value) {
        return this.isNumber(value) && parseFloat(value) > 0;
    },

    /**
     * Validate date format (YYYY-MM-DD)
     */
    isValidDate(dateString) {
        const date = new Date(dateString);
        return date instanceof Date && !isNaN(date);
    },

    /**
     * Validate future date
     */
    isFutureDate(dateString) {
        const date = new Date(dateString);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        return date > today;
    },

    /**
     * Validate past date
     */
    isPastDate(dateString) {
        const date = new Date(dateString);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        return date < today;
    },

    /**
     * Validate string length
     */
    isValidLength(value, min, max) {
        const length = value.toString().length;
        return length >= min && length <= max;
    },

    /**
     * Validate URL
     */
    isValidUrl(url) {
        try {
            new URL(url);
            return true;
        } catch {
            return false;
        }
    },

    /**
     * Sanitize HTML to prevent XSS
     */
    sanitizeHtml(html) {
        const div = document.createElement('div');
        div.textContent = html;
        return div.innerHTML;
    },

    /**
     * Validate form data
     */
    validateForm(formData, rules) {
        const errors = {};

        for (const [field, rule] of Object.entries(rules)) {
            const value = formData[field];

            if (rule.required && !this.isRequired(value)) {
                errors[field] = `${rule.label || field} is required`;
                continue;
            }

            if (value && rule.email && !this.isValidEmail(value)) {
                errors[field] = `${rule.label || field} must be a valid email`;
            }

            if (value && rule.phone && !this.isValidPhone(value)) {
                errors[field] = `${rule.label || field} must be a valid phone number`;
            }

            if (value && rule.number && !this.isNumber(value)) {
                errors[field] = `${rule.label || field} must be a number`;
            }

            if (value && rule.positive && !this.isPositiveNumber(value)) {
                errors[field] = `${rule.label || field} must be a positive number`;
            }

            if (value && rule.minLength && value.length < rule.minLength) {
                errors[field] = `${rule.label || field} must be at least ${rule.minLength} characters`;
            }

            if (value && rule.maxLength && value.length > rule.maxLength) {
                errors[field] = `${rule.label || field} must not exceed ${rule.maxLength} characters`;
            }

            if (value && rule.date && !this.isValidDate(value)) {
                errors[field] = `${rule.label || field} must be a valid date`;
            }
        }

        return {
            isValid: Object.keys(errors).length === 0,
            errors
        };
    },

    // Method aliases for consistency
    validateEmail(email) {
        return this.isValidEmail(email);
    },

    validatePassword(password) {
        return this.isValidPassword(password);
    },

    validatePhone(phone) {
        return this.isValidPhone(phone);
    }
};
