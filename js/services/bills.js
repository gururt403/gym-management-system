/**
 * Bills Service
 * Handle bill-related operations
 */

const BillsService = {
    /**
     * Get all bills
     */
    async getAll(filters = {}) {
        logger.info('Fetching all bills', filters);
        return await supabaseService.select('bills', '*', filters);
    },

    /**
     * Get bill by ID
     */
    async getById(id) {
        logger.info('Fetching bill by ID', { id });
        return await supabaseService.getById('bills', id);
    },

    /**
     * Create new bill
     */
    async create(billData) {
        logger.info('Creating new bill', billData);
        return await supabaseService.insert('bills', billData);
    },

    /**
     * Update bill
     */
    async update(id, billData) {
        logger.info('Updating bill', { id, billData });
        return await supabaseService.update('bills', id, billData);
    },

    /**
     * Delete bill
     */
    async delete(id) {
        logger.info('Deleting bill', { id });
        return await supabaseService.delete('bills', id);
    },

    /**
     * Get bills by member ID
     */
    async getByMemberId(memberId) {
        logger.info('Fetching bills by member ID', { memberId });
        return await supabaseService.select('bills', '*', { member_id: memberId });
    }
};
