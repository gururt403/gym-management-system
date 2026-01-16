/**
 * Loader Component
 * Display loading indicator
 */

const Loader = {
    loader: null,

    /**
     * Show loader
     */
    show(text = 'Loading...') {
        if (this.loader) {
            return;
        }

        this.loader = document.createElement('div');
        this.loader.className = 'loader';
        this.loader.innerHTML = `
            <div class="spinner"></div>
            <div class="loader-text">${text}</div>
        `;

        document.body.appendChild(this.loader);
        logger.debug('Loader shown');
    },

    /**
     * Hide loader
     */
    hide() {
        if (this.loader) {
            this.loader.remove();
            this.loader = null;
            logger.debug('Loader hidden');
        }
    },

    /**
     * Execute async function with loader
     */
    async withLoader(asyncFn, text = 'Loading...') {
        this.show(text);
        try {
            const result = await asyncFn();
            this.hide();
            return result;
        } catch (error) {
            this.hide();
            throw error;
        }
    }
};
