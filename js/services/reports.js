/**
 * Reports Service
 * Handle report generation and export
 */

const ReportsService = {
    /**
     * Generate member report
     */
    async generateMemberReport(filters = {}) {
        logger.info('Generating member report', filters);
        
        const { data, error } = await supabaseService.select('members', '*', filters);
        
        if (error) {
            logger.error('Failed to generate member report', error);
            return { success: false, error };
        }

        return { success: true, data };
    },

    /**
     * Generate revenue report
     */
    async generateRevenueReport(startDate, endDate) {
        logger.info('Generating revenue report', { startDate, endDate });
        
        try {
            const { data, error } = await supabaseService.select('bills', '*', { status: 'paid' });

            if (error) throw error;

            // Filter by date range
            const filteredData = data.filter(bill => {
                if (!bill.payment_date) return false;
                const paymentDate = new Date(bill.payment_date);
                return paymentDate >= new Date(startDate) && paymentDate <= new Date(endDate);
            });

            const totalRevenue = filteredData.reduce((sum, bill) => sum + parseFloat(bill.amount || 0), 0);

            return {
                success: true,
                data: {
                    bills: filteredData,
                    totalRevenue,
                    totalBills: filteredData.length
                }
            };
        } catch (error) {
            logger.error('Failed to generate revenue report', error);
            return { success: false, error };
        }
    },

    /**
     * Export data to CSV
     */
    exportToCSV(data, filename) {
        logger.info('Exporting to CSV', { filename, rows: data.length });

        if (!data || data.length === 0) {
            Toast.warning('No data to export');
            return;
        }

        // Convert data to CSV
        const headers = Object.keys(data[0]);
        const csvContent = [
            headers.join(','),
            ...data.map(row => 
                headers.map(header => {
                    const value = row[header];
                    // Escape quotes and wrap in quotes if contains comma
                    if (typeof value === 'string' && (value.includes(',') || value.includes('"'))) {
                        return `"${value.replace(/"/g, '""')}"`;
                    }
                    return value;
                }).join(',')
            )
        ].join('\n');

        Helpers.downloadFile(csvContent, `${filename}.csv`, 'text/csv');
        logger.info('CSV export completed', { filename });
    },

    /**
     * Export data to JSON
     */
    exportToJSON(data, filename) {
        logger.info('Exporting to JSON', { filename, rows: data.length });

        if (!data || data.length === 0) {
            Toast.warning('No data to export');
            return;
        }

        const jsonContent = JSON.stringify(data, null, 2);
        Helpers.downloadFile(jsonContent, `${filename}.json`, 'application/json');
        logger.info('JSON export completed', { filename });
    }
};
