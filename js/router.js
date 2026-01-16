/**
 * Router - Client-side routing
 * Handle navigation between views
 */

const Router = {
    routes: {},
    currentView: null,

    /**
     * Initialize router
     */
    init() {
        // Define routes
        this.routes = {
            '/': 'login',
            '/login': 'login',
            '/admin': 'admin-dashboard',
            '/member': 'member-dashboard',
            '/user': 'user-dashboard'
        };

        logger.info('Router initialized');
    },

    /**
     * Navigate to route
     */
    navigate(path) {
        const view = this.routes[path];
        
        if (!view) {
            logger.warn('Route not found', { path });
            this.navigate('/');
            return;
        }

        logger.info('Navigating to', { path, view });
        this.loadView(view);
    },

    /**
     * Load view based on user role
     */
    async loadView(view) {
        const app = document.getElementById('app');
        
        if (!app) {
            logger.error('App container not found');
            return;
        }

        // Clear current view
        app.innerHTML = '';

        switch(view) {
            case 'login':
                app.innerHTML = LoginView.render();
                LoginView.init();
                break;
            case 'admin-dashboard':
                if (!AuthService.isAdmin()) {
                    this.navigate('/');
                    return;
                }
                app.innerHTML = AdminDashboard.render();
                AdminDashboard.init();
                break;
            case 'member-dashboard':
                if (!AuthService.isMember()) {
                    this.navigate('/');
                    return;
                }
                app.innerHTML = MemberDashboard.render();
                MemberDashboard.init();
                break;
            case 'user-dashboard':
                if (!AuthService.isUser()) {
                    this.navigate('/');
                    return;
                }
                app.innerHTML = UserDashboard.render();
                UserDashboard.init();
                break;
            default:
                this.navigate('/');
        }

        this.currentView = view;
    },

    /**
     * Navigate based on user role
     */
    navigateByRole() {
        const user = AuthService.getCurrentUser();
        
        if (!user) {
            this.navigate('/login');
            return;
        }

        switch(user.role) {
            case CONFIG.ROLES.ADMIN:
                this.navigate('/admin');
                break;
            case CONFIG.ROLES.MEMBER:
                this.navigate('/member');
                break;
            case CONFIG.ROLES.USER:
                this.navigate('/user');
                break;
            default:
                this.navigate('/login');
        }
    }
};
