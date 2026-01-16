/**
 * Supplements Service
 * Handle supplement store operations
 */

const SupplementsService = {
    /**
     * Get all supplements
     */
    async getAll() {
        logger.info('Fetching all supplements');
        return await supabaseService.select('supplements', '*', { is_available: true });
    },

    /**
     * Get supplement by ID
     */
    async getById(id) {
        logger.info('Fetching supplement by ID', { id });
        return await supabaseService.getById('supplements', id);
    },

    /**
     * Create supplement
     */
    async create(supplementData) {
        logger.info('Creating supplement', supplementData);
        return await supabaseService.insert('supplements', supplementData);
    },

    /**
     * Update supplement
     */
    async update(id, supplementData) {
        logger.info('Updating supplement', { id, supplementData });
        return await supabaseService.update('supplements', id, supplementData);
    },

    /**
     * Delete supplement
     */
    async delete(id) {
        logger.info('Deleting supplement', { id });
        return await supabaseService.delete('supplements', id);
    }
};
