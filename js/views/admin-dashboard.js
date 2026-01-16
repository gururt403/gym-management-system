/**
 * Admin Dashboard View
 * Main dashboard for admin users
 */

const AdminDashboard = {
    currentView: 'dashboard',

    /**
     * Render admin dashboard
     */
    render() {
        const user = AuthService.getCurrentUser();
        
        return `
            <div class="dashboard-layout">
                <nav class="sidebar">
                    <div class="sidebar-header">
                        <i class="fas fa-dumbbell sidebar-logo"></i>
                        <span class="sidebar-title">GMS Admin</span>
                    </div>
                    
                    <ul class="sidebar-menu">
                        <li>
                            <a href="#" data-view="dashboard" class="active">
                                <i class="fas fa-chart-line"></i>
                                Dashboard
                            </a>
                        </li>
                        <li>
                            <a href="#" data-view="members">
                                <i class="fas fa-users"></i>
                                Members
                            </a>
                        </li>
                        <li>
                            <a href="#" data-view="bills">
                                <i class="fas fa-file-invoice-dollar"></i>
                                Bills
                            </a>
                        </li>
                        <li>
                            <a href="#" data-view="packages">
                                <i class="fas fa-box"></i>
                                Packages
                            </a>
                        </li>
                        <li>
                            <a href="#" data-view="notifications">
                                <i class="fas fa-bell"></i>
                                Notifications
                            </a>
                        </li>
                        <li>
                            <a href="#" data-view="supplements">
                                <i class="fas fa-pills"></i>
                                Supplements
                            </a>
                        </li>
                        <li>
                            <a href="#" data-view="diet">
                                <i class="fas fa-apple-alt"></i>
                                Diet Plans
                            </a>
                        </li>
                        <li>
                            <a href="#" data-view="reports">
                                <i class="fas fa-chart-bar"></i>
                                Reports
                            </a>
                        </li>
                    </ul>
                    
                    <div class="sidebar-footer">
                        <button id="admin-logout-btn" class="btn btn-secondary btn-sm btn-block">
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
                        ${this.renderDashboardView()}
                    </div>
                </main>
            </div>
        `;
    },

    /**
     * Initialize admin dashboard
     */
    init() {
        // Setup navigation
        const navLinks = document.querySelectorAll('.sidebar-menu a');
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const view = link.getAttribute('data-view');
                this.switchView(view);
                
                // Update active state
                navLinks.forEach(l => l.classList.remove('active'));
                link.classList.add('active');
            });
        });

        // Setup logout
        const logoutBtn = document.getElementById('admin-logout-btn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', this.handleLogout.bind(this));
        }

        // Load initial data
        this.loadDashboardData();

        logger.info('Admin dashboard initialized');
    },

    /**
     * Switch between views
     */
    switchView(view) {
        this.currentView = view;
        const contentArea = document.getElementById('content-area');
        const pageTitle = document.getElementById('page-title');

        // Update title
        pageTitle.textContent = Helpers.toTitleCase(view);

        // Load view content
        switch(view) {
            case 'dashboard':
                contentArea.innerHTML = this.renderDashboardView();
                this.loadDashboardData();
                break;
            case 'members':
                contentArea.innerHTML = this.renderMembersView();
                break;
            case 'bills':
                contentArea.innerHTML = this.renderBillsView();
                break;
            case 'packages':
                contentArea.innerHTML = this.renderPackagesView();
                break;
            case 'notifications':
                contentArea.innerHTML = this.renderNotificationsView();
                break;
            case 'supplements':
                contentArea.innerHTML = this.renderSupplementsView();
                break;
            case 'diet':
                contentArea.innerHTML = this.renderDietView();
                break;
            case 'reports':
                contentArea.innerHTML = this.renderReportsView();
                break;
            default:
                contentArea.innerHTML = '<p>View not found</p>';
        }

        logger.info('View switched', { view });
    },

    /**
     * Render dashboard view
     */
    renderDashboardView() {
        return `
            <div class="stats-grid">
                <div class="stat-card primary">
                    <div class="stat-header">
                        <div class="stat-icon">
                            <i class="fas fa-users"></i>
                        </div>
                    </div>
                    <div class="stat-value" id="total-members">--</div>
                    <div class="stat-label">Total Members</div>
                </div>
                
                <div class="stat-card success">
                    <div class="stat-header">
                        <div class="stat-icon">
                            <i class="fas fa-user-check"></i>
                        </div>
                    </div>
                    <div class="stat-value" id="active-members">--</div>
                    <div class="stat-label">Active Members</div>
                </div>
                
                <div class="stat-card warning">
                    <div class="stat-header">
                        <div class="stat-icon">
                            <i class="fas fa-file-invoice"></i>
                        </div>
                    </div>
                    <div class="stat-value" id="pending-bills">--</div>
                    <div class="stat-label">Pending Bills</div>
                </div>
                
                <div class="stat-card danger">
                    <div class="stat-header">
                        <div class="stat-icon">
                            <i class="fas fa-rupee-sign"></i>
                        </div>
                    </div>
                    <div class="stat-value" id="monthly-revenue">--</div>
                    <div class="stat-label">Monthly Revenue</div>
                </div>
            </div>

            <div class="grid grid-2">
                <div class="card">
                    <div class="card-header">
                        <h3 class="card-title">
                            <i class="fas fa-chart-line"></i>
                            Recent Activity
                        </h3>
                    </div>
                    <div class="card-body">
                        <p>Activity log will be displayed here</p>
                    </div>
                </div>

                <div class="card">
                    <div class="card-header">
                        <h3 class="card-title">
                            <i class="fas fa-bell"></i>
                            Quick Actions
                        </h3>
                    </div>
                    <div class="card-body">
                        <div class="flex flex-col gap-2">
                            <button class="btn btn-primary" onclick="AdminDashboard.switchView('members')">
                                <i class="fas fa-user-plus"></i>
                                Add New Member
                            </button>
                            <button class="btn btn-primary" onclick="AdminDashboard.switchView('bills')">
                                <i class="fas fa-file-invoice"></i>
                                Create Bill
                            </button>
                            <button class="btn btn-primary" onclick="AdminDashboard.switchView('notifications')">
                                <i class="fas fa-bell"></i>
                                Send Notification
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    /**
     * Render members view
     */
    renderMembersView() {
        return `
            <div class="card">
                <div class="card-header">
                    <h3 class="card-title">
                        <i class="fas fa-users"></i>
                        Member Management
                    </h3>
                    <div class="card-actions">
                        <button class="btn btn-primary" onclick="AdminDashboard.addMember()">
                            <i class="fas fa-plus"></i>
                            Add Member
                        </button>
                    </div>
                </div>
                <div class="card-body">
                    <div class="search-bar">
                        <i class="fas fa-search search-icon"></i>
                        <input type="text" id="member-search" class="form-control" placeholder="Search members...">
                    </div>
                    <div class="table-wrapper">
                        <table class="table">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Name</th>
                                    <th>Email</th>
                                    <th>Phone</th>
                                    <th>Status</th>
                                    <th>Join Date</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody id="members-table-body">
                                <tr>
                                    <td colspan="7" class="text-center">Loading...</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        `;
    },

    /**
     * Render other views (bills, packages, etc.)
     */
    renderBillsView() {
        return '<div class="card"><div class="card-body"><p>Bills management coming soon...</p></div></div>';
    },

    renderPackagesView() {
        return '<div class="card"><div class="card-body"><p>Package management coming soon...</p></div></div>';
    },

    renderNotificationsView() {
        return '<div class="card"><div class="card-body"><p>Notification management coming soon...</p></div></div>';
    },

    renderSupplementsView() {
        return '<div class="card"><div class="card-body"><p>Supplement management coming soon...</p></div></div>';
    },

    renderDietView() {
        return '<div class="card"><div class="card-body"><p>Diet plan management coming soon...</p></div></div>';
    },

    renderReportsView() {
        return '<div class="card"><div class="card-body"><p>Reports coming soon...</p></div></div>';
    },

    /**
     * Load dashboard data
     */
    async loadDashboardData() {
        try {
            // This would fetch real data from Supabase
            // For now, showing placeholder
            setTimeout(() => {
                document.getElementById('total-members').textContent = '150';
                document.getElementById('active-members').textContent = '142';
                document.getElementById('pending-bills').textContent = '23';
                document.getElementById('monthly-revenue').textContent = '₹2,45,000';
            }, 500);
        } catch (error) {
            logger.error('Failed to load dashboard data', error);
            Toast.error('Failed to load dashboard data');
        }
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
            } else {
                Toast.error('Logout failed');
            }
        } catch (error) {
            Loader.hide();
            Toast.error('An error occurred during logout');
            logger.error('Logout error', error);
        }
    },

    /**
     * Add member (placeholder)
     */
    addMember() {
        Toast.info('Add member functionality coming soon');
    }
};
