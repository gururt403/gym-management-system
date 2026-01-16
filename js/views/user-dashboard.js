/**
 * User Dashboard View
 * Public user dashboard for viewing gym information
 */

const UserDashboard = {
    /**
     * Render user dashboard
     */
    render() {
        const user = AuthService.getCurrentUser();
        
        return `
            <div class="dashboard-layout">
                <nav class="sidebar">
                    <div class="sidebar-header">
                        <i class="fas fa-dumbbell sidebar-logo"></i>
                        <span class="sidebar-title">GMS Viewer</span>
                    </div>
                    
                    <ul class="sidebar-menu">
                        <li>
                            <a href="#" data-view="search" class="active">
                                <i class="fas fa-search"></i>
                                Search Records
                            </a>
                        </li>
                        <li>
                            <a href="#" data-view="details">
                                <i class="fas fa-info-circle"></i>
                                Gym Details
                            </a>
                        </li>
                    </ul>
                    
                    <div class="sidebar-footer">
                        <button id="user-logout-btn" class="btn btn-secondary btn-sm btn-block">
                            <i class="fas fa-sign-out-alt"></i>
                            Logout
                        </button>
                    </div>
                </nav>
                
                <main class="main-content">
                    <header class="topbar">
                        <div class="topbar-left">
                            <h2 id="page-title">Search Records</h2>
                        </div>
                        <div class="topbar-right">
                            <div class="user-profile">
                                <div class="user-avatar">
                                    ${Helpers.getInitials(user.name || user.email)}
                                </div>
                                <span>${user.name || user.email}</span>
                            </div>
                        </div>
                    </header>
                    
                    <div class="content-area" id="content-area">
                        <div class="card">
                            <div class="card-body">
                                <h3>Search Member Records</h3>
                                <p>Use the search functionality to find gym member records and information.</p>
                                <div class="search-bar mt-3">
                                    <i class="fas fa-search search-icon"></i>
                                    <input type="text" class="form-control" placeholder="Search members...">
                                </div>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        `;
    },

    /**
     * Initialize user dashboard
     */
    init() {
        const logoutBtn = document.getElementById('user-logout-btn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', this.handleLogout.bind(this));
        }
        logger.info('User dashboard initialized');
    },

    /**
     * Handle logout
     */
    async handleLogout() {
        try {
            Loader.show('Logging out...');
            const result = await AuthService.logout();
            Loader.hide();
            
            if (result.success) {
                Toast.success('Logged out successfully');
                Router.navigate('/login');
            }
        } catch (error) {
            Loader.hide();
            Toast.error('Logout failed');
            logger.error('Logout error', error);
        }
    }
};
