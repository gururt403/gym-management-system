/**
 * Login View
 * Handle user login interface
 */

const LoginView = {
    /**
     * Render login view
     */
    render() {
        return `
            <div class="login-container">
                <div class="login-card">
                    <div class="login-header">
                        <div class="login-logo">
                            <i class="fas fa-dumbbell"></i>
                        </div>
                        <h1 class="login-title">Gym Management System</h1>
                        <p class="login-subtitle">Digital receipts and seamless management</p>
                    </div>
                    
                    <form id="login-form" class="login-form">
                        <div class="form-group">
                            <label for="email" class="form-label required">Email Address</label>
                            <input 
                                type="email" 
                                id="email" 
                                name="email" 
                                class="form-control" 
                                placeholder="Enter your email"
                                required
                                autocomplete="email"
                            />
                            <div class="form-error" id="email-error"></div>
                        </div>
                        
                        <div class="form-group">
                            <label for="password" class="form-label required">Password</label>
                            <input 
                                type="password" 
                                id="password" 
                                name="password" 
                                class="form-control" 
                                placeholder="Enter your password"
                                required
                                autocomplete="current-password"
                            />
                            <div class="form-error" id="password-error"></div>
                        </div>
                        
                        <button type="submit" class="btn btn-primary btn-block btn-lg">
                            <i class="fas fa-sign-in-alt"></i>
                            Sign In
                        </button>
                        
                        <div class="login-footer">
                            <a href="#" id="forgot-password-link">Forgot your password?</a>
                        </div>
                    </form>
                </div>
            </div>
        `;
    },

    /**
     * Initialize login view
     */
    init() {
        const form = document.getElementById('login-form');
        const forgotLink = document.getElementById('forgot-password-link');

        if (form) {
            form.addEventListener('submit', this.handleLogin.bind(this));
        }

        if (forgotLink) {
            forgotLink.addEventListener('click', this.handleForgotPassword.bind(this));
        }

        logger.info('Login view initialized');
    },

    /**
     * Handle login form submission
     */
    async handleLogin(event) {
        event.preventDefault();
        
        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value;

        // Validate
        if (!Validator.validateEmail(email)) {
            Toast.error('Please enter a valid email address');
            return;
        }

        if (!password) {
            Toast.error('Please enter your password');
            return;
        }

        try {
            Loader.show('Signing in...');

            const result = await AuthService.login(email, password);

            Loader.hide();

            if (result.success) {
                Toast.success(`Welcome back, ${result.user.name || result.user.email}!`);
                Router.navigateByRole();
            } else {
                Toast.error(result.error || 'Login failed. Please check your credentials.');
            }
        } catch (error) {
            Loader.hide();
            Toast.error('An error occurred during login. Please try again.');
            logger.error('Login error', error);
        }
    },

    /**
     * Handle forgot password
     */
    async handleForgotPassword(event) {
        event.preventDefault();

        const email = prompt('Enter your email address:');
        
        if (!email) return;

        if (!Validator.validateEmail(email)) {
            Toast.error('Please enter a valid email address');
            return;
        }

        try {
            Loader.show('Sending reset link...');

            const result = await AuthService.resetPassword(email);

            Loader.hide();

            if (result.success) {
                Toast.success('Password reset link sent to your email');
            } else {
                Toast.error(result.error || 'Failed to send reset link');
            }
        } catch (error) {
            Loader.hide();
            Toast.error('An error occurred. Please try again.');
            logger.error('Forgot password error', error);
        }
    }
};
