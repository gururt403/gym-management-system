/**
 * Authentication Service (Mock)
 * Handle user authentication with local storage
 */

const AuthService = {
    currentUser: null,

    /**
     * Initialize auth service
     */
    async init() {
        const user = Storage.getCurrentUser();
        if (user) {
            this.currentUser = user;
            logger.info('Auth initialized with cached user', { userId: user.id });
        }
    },

    /**
     * Login user (Mock)
     */
    async login(email, password) {
        try {
            logger.info('Login attempt', { email });

            // Get demo users
            const users = JSON.parse(localStorage.getItem('demo_users') || '[]');
            const user = users.find(u => u.email === email && u.password === password);

            if (!user) {
                throw new Error('Invalid email or password');
            }

            // Create session
            const session = {
                access_token: 'demo_token_' + Date.now(),
                user: { id: user.id, email: user.email }
            };

            // Store session data
            Storage.setLocal('user_session', session);
            Storage.setLocal('current_user', { id: user.id, email: user.email, role: user.role, name: user.name });

            this.currentUser = { id: user.id, email: user.email, role: user.role, name: user.name };

            logger.info('Login successful', { userId: user.id, role: user.role });

            return { success: true, user: this.currentUser };
        } catch (error) {
            logger.error('Login exception', error);
            return { success: false, error: error.message };
        }
    },

    /**
     * Logout user
     */
    async logout() {
        try {
            logger.info('Logout attempt', { userId: this.currentUser?.id });

            Storage.removeLocal('user_session');
            Storage.removeLocal('current_user');
            this.currentUser = null;

            logger.info('Logout successful');
            return { success: true };
        } catch (error) {
            logger.error('Logout exception', error);
            return { success: false, error: error.message };
        }
    },

    /**
     * Register new user (Mock)
     */
    async register(email, password, role = 'user', name = '') {
        try {
            logger.info('Register attempt', { email, role });

            const users = JSON.parse(localStorage.getItem('demo_users') || '[]');

            // Check if user exists
            if (users.find(u => u.email === email)) {
                throw new Error('User already exists');
            }

            // Create new user
            const newUser = {
                id: String(Date.now()),
                email,
                password,
                role,
                name: name || email.split('@')[0]
            };

            users.push(newUser);
            localStorage.setItem('demo_users', JSON.stringify(users));

            logger.info('Registration successful', { userId: newUser.id });

            return { success: true, user: newUser };
        } catch (error) {
            logger.error('Registration exception', error);
            return { success: false, error: error.message };
        }
    },

    /**
     * Reset password (Mock)
     */
    async resetPassword(email) {
        try {
            logger.info('Password reset attempt', { email });

            const users = JSON.parse(localStorage.getItem('demo_users') || '[]');
            const user = users.find(u => u.email === email);

            if (!user) {
                throw new Error('User not found');
            }

            logger.info('Password reset email sent (mock)', { email });

            return { success: true, message: 'Password reset email sent (demo mode)' };
        } catch (error) {
            logger.error('Password reset exception', error);
            return { success: false, error: error.message };
        }
    },

    /**
     * Update password (Mock)
     */
    async updatePassword(newPassword) {
        try {
            if (!this.currentUser) {
                throw new Error('No user logged in');
            }

            logger.info('Password update attempt', { userId: this.currentUser.id });

            const users = JSON.parse(localStorage.getItem('demo_users') || '[]');
            const userIndex = users.findIndex(u => u.id === this.currentUser.id);

            if (userIndex !== -1) {
                users[userIndex].password = newPassword;
                localStorage.setItem('demo_users', JSON.stringify(users));
            }

            logger.info('Password updated successfully');

            return { success: true };
        } catch (error) {
            logger.error('Password update exception', error);
            return { success: false, error: error.message };
        }
    },

    /**
     * Get current user
     */
    getCurrentUser() {
        return this.currentUser || Storage.getCurrentUser();
    },

    /**
     * Check if user has role
     */
    hasRole(role) {
        const user = this.getCurrentUser();
        return user && user.role === role;
    },

    /**
     * Check if user is admin
     */
    isAdmin() {
        return this.hasRole('admin');
    },

    /**
     * Check if user is member
     */
    isMember() {
        return this.hasRole('member');
    },

    /**
     * Check if user is regular user
     */
    isUser() {
        return this.hasRole('user');
    },

    /**
     * Check if user is authenticated
     */
    isAuthenticated() {
        return !!this.getCurrentUser();
    }
};
