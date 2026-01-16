/**
 * Member Dashboard View
 * Dashboard for gym members
 */

const MemberDashboard = {
    /**
     * Render member dashboard
     */
    render() {
        const user = AuthService.getCurrentUser();
        
        return `
            <div class="dashboard-layout">
                <nav class="sidebar">
                    <div class="sidebar-header">
                        <i class="fas fa-dumbbell sidebar-logo"></i>
                        <span class="sidebar-title">GMS Member</span>
                    </div>
                    
                    <ul class="sidebar-menu">
                        <li>
                            <a href="#" data-view="dashboard" class="active">
                                <i class="fas fa-home"></i>
                                Dashboard
                            </a>
                        </li>
                        <li>
                            <a href="#" data-view="bills">
                                <i class="fas fa-receipt"></i>
                                My Bills
                            </a>
                        </li>
                        <li>
                            <a href="#" data-view="notifications">
                                <i class="fas fa-bell"></i>
                                Notifications
                            </a>
                        </li>
                        <li>
                            <a href="#" data-view="profile">
                                <i class="fas fa-user"></i>
                                Profile
                            </a>
                        </li>
                    </ul>
                    
                    <div class="sidebar-footer">
                        <button id="member-logout-btn" class="btn btn-secondary btn-sm btn-block">
                            <i class="fas fa-sign-out-alt"></i>
                            Logout
                        </button>
                    </div>
                </nav>
                
                <main class="main-content">
                    <header class="topbar">
                        <div class="topbar-left">
                            <h2 id="page-title">Dashboard</h2>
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
                                <h3>Welcome, ${user.name || user.email}!</h3>
                                <p>This is your member dashboard. You can view your bills, notifications, and manage your profile here.</p>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        `;
    },

    /**
     * Initialize member dashboard
     */
    init() {
        const logoutBtn = document.getElementById('member-logout-btn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', this.handleLogout.bind(this));
        }
        logger.info('Member dashboard initialized');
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
