/**
 * Mock Database Service
 * Local storage-based database for demo mode
 */

class SupabaseService {
    constructor() {
        this.init();
    }

    /**
     * Initialize mock database
     */
    init() {
        try {
            // Initialize demo data if not exists
            if (!localStorage.getItem('demo_users')) {
                this.initDemoData();
            }
            logger.info('Mock database initialized');
        } catch (error) {
            logger.error('Failed to initialize mock database', error);
            throw error;
        }
    }

    /**
     * Initialize demo data
     */
    initDemoData() {
        const demoUsers = [
            { id: '1', email: 'admin@gym.com', password: 'admin123', role: 'admin', name: 'Admin User' },
            { id: '2', email: 'member@gym.com', password: 'member123', role: 'member', name: 'John Doe' },
            { id: '3', email: 'user@gym.com', password: 'user123', role: 'user', name: 'Guest User' }
        ];
        localStorage.setItem('demo_users', JSON.stringify(demoUsers));
        
        const demoMembers = [
            { id: 1, user_id: '2', name: 'John Doe', email: 'member@gym.com', phone: '1234567890', address: '123 Main St', date_of_birth: '1990-01-01', join_date: '2024-01-01', package_id: 1, status: 'active', created_at: new Date().toISOString() },
            { id: 2, user_id: null, name: 'Jane Smith', email: 'jane@example.com', phone: '0987654321', address: '456 Oak Ave', date_of_birth: '1995-05-15', join_date: '2024-02-01', package_id: 2, status: 'active', created_at: new Date().toISOString() }
        ];
        localStorage.setItem('demo_members', JSON.stringify(demoMembers));
        
        const demoPackages = [
            { id: 1, name: 'Basic Monthly', type: 'monthly', price: 50, duration_days: 30, features: 'Gym access, Locker', created_at: new Date().toISOString() },
            { id: 2, name: 'Premium Quarterly', type: 'quarterly', price: 120, duration_days: 90, features: 'Gym + Pool + Classes', created_at: new Date().toISOString() },
            { id: 3, name: 'VIP Yearly', type: 'yearly', price: 400, duration_days: 365, features: 'All facilities + PT', created_at: new Date().toISOString() }
        ];
        localStorage.setItem('demo_packages', JSON.stringify(demoPackages));
        
        const demoBills = [
            { id: 1, member_id: 1, package_id: 1, amount: 50, due_date: '2024-02-01', status: 'paid', payment_date: '2024-01-15', payment_method: 'cash', created_at: new Date().toISOString() },
            { id: 2, member_id: 2, package_id: 2, amount: 120, due_date: '2024-02-15', status: 'pending', payment_date: null, payment_method: null, created_at: new Date().toISOString() }
        ];
        localStorage.setItem('demo_bills', JSON.stringify(demoBills));
        
        const demoNotifications = [
            { id: 1, member_id: 1, title: 'Welcome!', message: 'Welcome to our gym', type: 'info', is_read: false, created_at: new Date().toISOString() }
        ];
        localStorage.setItem('demo_notifications', JSON.stringify(demoNotifications));
        
        localStorage.setItem('demo_supplements', JSON.stringify([]));
        localStorage.setItem('demo_diet_plans', JSON.stringify([]));
        
        logger.info('Demo data initialized');
    }

    /**
     * Get client (mock)
     */
    getClient() {
        return { 
            auth: { 
                getSession: async () => ({ data: { session: Storage.getLocal('user_session') } }),
                signInWithPassword: async () => ({ data: null, error: null }),
                signOut: async () => ({ error: null })
            } 
        };
    }

    /**
     * Select data from table
     */
    async select(table, query = '*', filters = {}) {
        logger.info('Mock SELECT', { table, filters });
        
        const storageKey = `demo_${table}`;
        let data = JSON.parse(localStorage.getItem(storageKey) || '[]');
        
        // Apply filters
        for (const [key, value] of Object.entries(filters)) {
            if (value !== undefined && value !== null) {
                data = data.filter(item => item[key] == value);
            }
        }
        
        return { data, error: null };
    }

    /**
     * Insert data into table
     */
    async insert(table, data) {
        logger.info('Mock INSERT', { table });
        
        const storageKey = `demo_${table}`;
        const items = JSON.parse(localStorage.getItem(storageKey) || '[]');
        const newItem = { ...data, id: Date.now(), created_at: new Date().toISOString() };
        items.push(newItem);
        localStorage.setItem(storageKey, JSON.stringify(items));
        
        return { data: newItem, error: null };
    }

    /**
     * Update data in table
     */
    async update(table, id, data) {
        logger.info('Mock UPDATE', { table, id });
        
        const storageKey = `demo_${table}`;
        let items = JSON.parse(localStorage.getItem(storageKey) || '[]');
        items = items.map(item => item.id == id ? { ...item, ...data } : item);
        localStorage.setItem(storageKey, JSON.stringify(items));
        
        const updated = items.find(item => item.id == id);
        return { data: updated, error: null };
    }

    /**
     * Delete record from table
     */
    async delete(table, id) {
        logger.info('Mock DELETE', { table, id });
        
        const storageKey = `demo_${table}`;
        let items = JSON.parse(localStorage.getItem(storageKey) || '[]');
        items = items.filter(item => item.id != id);
        localStorage.setItem(storageKey, JSON.stringify(items));
        
        return { data: null, error: null };
    }

    /**
     * Get single record by ID
     */
    async getById(table, id) {
        logger.info('Mock GET BY ID', { table, id });
        
        const storageKey = `demo_${table}`;
        const items = JSON.parse(localStorage.getItem(storageKey) || '[]');
        const data = items.find(item => item.id == id);
        
        return { data, error: null };
    }

    /**
     * Count records in table
     */
    async count(table, filters = {}) {
        logger.info('Mock COUNT', { table, filters });
        
        const storageKey = `demo_${table}`;
        let items = JSON.parse(localStorage.getItem(storageKey) || '[]');
        
        for (const [key, value] of Object.entries(filters)) {
            if (value !== undefined && value !== null) {
                items = items.filter(item => item[key] == value);
            }
        }
        
        return { data: items.length, count: items.length, error: null };
    }

    /**
     * Search records
     */
    async search(table, column, searchTerm) {
        logger.info('Mock SEARCH', { table, column, searchTerm });
        
        const storageKey = `demo_${table}`;
        let items = JSON.parse(localStorage.getItem(storageKey) || '[]');
        const data = items.filter(item => 
            item[column] && item[column].toString().toLowerCase().includes(searchTerm.toLowerCase())
        );
        
        return { data, error: null };
    }

    /**
     * Get records with pagination
     */
    async paginate(table, page = 1, pageSize = 10, filters = {}) {
        logger.info('Mock PAGINATE', { table, page, pageSize, filters });
        
        const storageKey = `demo_${table}`;
        let items = JSON.parse(localStorage.getItem(storageKey) || '[]');
        
        for (const [key, value] of Object.entries(filters)) {
            if (value !== undefined && value !== null) {
                items = items.filter(item => item[key] == value);
            }
        }
        
        const from = (page - 1) * pageSize;
        const to = from + pageSize;
        const data = items.slice(from, to);
        
        return { data, count: items.length, error: null };
    }
}

// Export singleton instance
const supabaseService = new SupabaseService();
