/**
 * Main Application Entry Point
 * Initialize and start the application
 */

const App = {
    /**
     * Initialize application
     */
    async init() {
        try {
            logger.info('Application starting...');

            // Show loader
            Loader.show('Initializing...');

            // Initialize components
            Toast.init();

            // Initialize Supabase
            supabaseService.init();

            // Initialize Auth
            await AuthService.init();

            // Initialize Router
            Router.init();

            // Check authentication and navigate
            if (AuthService.isAuthenticated()) {
                logger.info('User authenticated, navigating to dashboard');
                Router.navigateByRole();
            } else {
                logger.info('User not authenticated, showing login');
                Router.navigate('/login');
            }

            // Hide loader
            Loader.hide();

            logger.info('Application initialized successfully');
        } catch (error) {
            logger.error('Application initialization failed', error);
            Loader.hide();
            Toast.error('Failed to initialize application. Please check your configuration.', 'Initialization Error');
        }
    },

    /**
     * Handle global errors
     */
    handleError(error) {
        logger.error('Global error', error);
        Toast.error(error.message || 'An unexpected error occurred', 'Error');
    }
};

// Global error handler
window.addEventListener('error', (event) => {
    App.handleError(event.error);
});

// Unhandled promise rejection handler
window.addEventListener('unhandledrejection', (event) => {
    App.handleError(event.reason);
});

// Start application when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    App.init();
});
