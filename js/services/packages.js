/**
 * Packages Service
 * Handle package-related operations
 */

const PackagesService = {
    /**
     * Get all packages
     */
    async getAll() {
        logger.info('Fetching all packages');
        return await supabaseService.select('packages', '*', { is_active: true });
    },

    /**
     * Get package by ID
     */
    async getById(id) {
        logger.info('Fetching package by ID', { id });
        return await supabaseService.getById('packages', id);
    },

    /**
     * Create new package
     */
    async create(packageData) {
        logger.info('Creating new package', packageData);
        return await supabaseService.insert('packages', packageData);
    },

    /**
     * Update package
     */
    async update(id, packageData) {
        logger.info('Updating package', { id, packageData });
        return await supabaseService.update('packages', id, packageData);
    },

    /**
     * Delete package
     */
    async delete(id) {
        logger.info('Deleting package', { id });
        return await supabaseService.delete('packages', id);
    }
};
