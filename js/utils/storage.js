/**
 * Storage Utility
 * LocalStorage and SessionStorage wrapper with error handling
 */

const Storage = {
    /**
     * Set item in localStorage
     */
    setLocal(key, value) {
        try {
            const data = JSON.stringify(value);
            localStorage.setItem(key, data);
            logger.debug('LocalStorage set', { key });
            return true;
        } catch (error) {
            logger.error('Failed to set localStorage', { key, error });
            return false;
        }
    },

    /**
     * Get item from localStorage
     */
    getLocal(key) {
        try {
            const data = localStorage.getItem(key);
            return data ? JSON.parse(data) : null;
        } catch (error) {
            logger.error('Failed to get localStorage', { key, error });
            return null;
        }
    },

    /**
     * Remove item from localStorage
     */
    removeLocal(key) {
        try {
            localStorage.removeItem(key);
            logger.debug('LocalStorage removed', { key });
            return true;
        } catch (error) {
            logger.error('Failed to remove localStorage', { key, error });
            return false;
        }
    },

    /**
     * Clear all localStorage
     */
    clearLocal() {
        try {
            localStorage.clear();
            logger.info('LocalStorage cleared');
            return true;
        } catch (error) {
            logger.error('Failed to clear localStorage', error);
            return false;
        }
    },

    /**
     * Set item in sessionStorage
     */
    setSession(key, value) {
        try {
            const data = JSON.stringify(value);
            sessionStorage.setItem(key, data);
            logger.debug('SessionStorage set', { key });
            return true;
        } catch (error) {
            logger.error('Failed to set sessionStorage', { key, error });
            return false;
        }
    },

    /**
     * Get item from sessionStorage
     */
    getSession(key) {
        try {
            const data = sessionStorage.getItem(key);
            return data ? JSON.parse(data) : null;
        } catch (error) {
            logger.error('Failed to get sessionStorage', { key, error });
            return null;
        }
    },

    /**
     * Remove item from sessionStorage
     */
    removeSession(key) {
        try {
            sessionStorage.removeItem(key);
            logger.debug('SessionStorage removed', { key });
            return true;
        } catch (error) {
            logger.error('Failed to remove sessionStorage', { key, error });
            return false;
        }
    },

    /**
     * Clear all sessionStorage
     */
    clearSession() {
        try {
            sessionStorage.clear();
            logger.info('SessionStorage cleared');
            return true;
        } catch (error) {
            logger.error('Failed to clear sessionStorage', error);
            return false;
        }
    },

    /**
     * Get current user from storage
     */
    getCurrentUser() {
        return this.getLocal('current_user');
    },

    /**
     * Set current user in storage
     */
    setCurrentUser(user) {
        return this.setLocal('current_user', user);
    },

    /**
     * Remove current user from storage
     */
    removeCurrentUser() {
        return this.removeLocal('current_user');
    },

    /**
     * Get auth token from storage
     */
    getAuthToken() {
        return this.getLocal('authToken');
    },

    /**
     * Set auth token in storage
     */
    setAuthToken(token) {
        return this.setLocal('authToken', token);
    },

    /**
     * Remove auth token from storage
     */
    removeAuthToken() {
        return this.removeLocal('authToken');
    }
};
