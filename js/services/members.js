/**
 * Members Service
 * Handle member-related operations
 */

const MembersService = {
    /**
     * Get all members
     */
    async getAll(filters = {}) {
        logger.info('Fetching all members', filters);
        return await supabaseService.select('members', '*', filters);
    },

    /**
     * Get member by ID
     */
    async getById(id) {
        logger.info('Fetching member by ID', { id });
        return await supabaseService.getById('members', id);
    },

    /**
     * Create new member
     */
    async create(memberData) {
        logger.info('Creating new member', memberData);
        return await supabaseService.insert('members', memberData);
    },

    /**
     * Update member
     */
    async update(id, memberData) {
        logger.info('Updating member', { id, memberData });
        return await supabaseService.update('members', id, memberData);
    },

    /**
     * Delete member
     */
    async delete(id) {
        logger.info('Deleting member', { id });
        return await supabaseService.delete('members', id);
    },

    /**
     * Search members
     */
    async search(searchTerm) {
        logger.info('Searching members', { searchTerm });
        return await supabaseService.search('members', 'full_name', searchTerm);
    }
};
