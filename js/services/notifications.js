/**
 * Notifications Service
 * Handle notification operations
 */

const NotificationsService = {
    /**
     * Get all notifications
     */
    async getAll(filters = {}) {
        logger.info('Fetching all notifications', filters);
        return await supabaseService.select('notifications', '*', filters);
    },

    /**
     * Create notification
     */
    async create(notificationData) {
        logger.info('Creating notification', notificationData);
        return await supabaseService.insert('notifications', notificationData);
    },

    /**
     * Mark as read
     */
    async markAsRead(id) {
        logger.info('Marking notification as read', { id });
        return await supabaseService.update('notifications', id, { is_read: true });
    },

    /**
     * Delete notification
     */
    async delete(id) {
        logger.info('Deleting notification', { id });
        return await supabaseService.delete('notifications', id);
    }
};
