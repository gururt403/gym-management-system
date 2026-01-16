/**
 * Diet Service
 * Handle diet plan operations
 */

const DietService = {
    /**
     * Get all diet plans
     */
    async getAll(filters = {}) {
        logger.info('Fetching all diet plans', filters);
        return await supabaseService.select('diet_plans', '*', filters);
    },

    /**
     * Get diet plan by ID
     */
    async getById(id) {
        logger.info('Fetching diet plan by ID', { id });
        return await supabaseService.getById('diet_plans', id);
    },

    /**
     * Create diet plan
     */
    async create(dietData) {
        logger.info('Creating diet plan', dietData);
        return await supabaseService.insert('diet_plans', dietData);
    },

    /**
     * Update diet plan
     */
    async update(id, dietData) {
        logger.info('Updating diet plan', { id, dietData });
        return await supabaseService.update('diet_plans', id, dietData);
    },

    /**
     * Delete diet plan
     */
    async delete(id) {
        logger.info('Deleting diet plan', { id });
        return await supabaseService.delete('diet_plans', id);
    },

    /**
     * Get diet plans by member ID
     */
    async getByMemberId(memberId) {
        logger.info('Fetching diet plans by member ID', { memberId });
        return await supabaseService.select('diet_plans', '*', { member_id: memberId });
    }
};
