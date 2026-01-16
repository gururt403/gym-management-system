/**
 * Modal Component
 * Display modal dialogs
 */

const Modal = {
    /**
     * Show modal dialog
     */
    show(title, content, options = {}) {
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.id = options.id || 'modal-' + Helpers.generateId();

        const showFooter = options.showFooter !== false;
        const onConfirm = options.onConfirm || null;
        const onCancel = options.onCancel || null;
        const confirmText = options.confirmText || 'Confirm';
        const cancelText = options.cancelText || 'Cancel';
        const confirmClass = options.confirmClass || 'btn-primary';

        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3 class="modal-title">
                        ${options.icon ? `<i class="${options.icon}"></i>` : ''}
                        ${title}
                    </h3>
                    <button class="modal-close" onclick="Modal.close('${modal.id}')">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="modal-body">
                    ${content}
                </div>
                ${showFooter ? `
                    <div class="modal-footer">
                        <button class="btn btn-secondary" onclick="Modal.close('${modal.id}')">
                            ${cancelText}
                        </button>
                        <button class="btn ${confirmClass}" id="modal-confirm-${modal.id}">
                            ${confirmText}
                        </button>
                    </div>
                ` : ''}
            </div>
        `;

        document.body.appendChild(modal);

        // Close on background click
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                this.close(modal.id);
            }
        });

        // Close on Escape key
        const escapeHandler = (e) => {
            if (e.key === 'Escape') {
                this.close(modal.id);
                document.removeEventListener('keydown', escapeHandler);
            }
        };
        document.addEventListener('keydown', escapeHandler);

        // Confirm button handler
        if (onConfirm && showFooter) {
            const confirmBtn = document.getElementById(`modal-confirm-${modal.id}`);
            confirmBtn.addEventListener('click', async () => {
                const result = await onConfirm();
                if (result !== false) {
                    this.close(modal.id);
                }
            });
        }

        logger.info('Modal shown', { title });
        return modal.id;
    },

    /**
     * Close modal by ID
     */
    close(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.remove();
            logger.info('Modal closed', { modalId });
        }
    },

    /**
     * Show confirmation dialog
     */
    confirm(title, message, onConfirm, onCancel = null) {
        return this.show(title, `<p>${message}</p>`, {
            icon: 'fas fa-question-circle',
            onConfirm: async () => {
                if (onConfirm) {
                    return await onConfirm();
                }
            },
            onCancel: onCancel,
            confirmText: 'Yes',
            cancelText: 'No',
            confirmClass: 'btn-primary'
        });
    },

    /**
     * Show delete confirmation
     */
    confirmDelete(itemName, onConfirm) {
        return this.show(
            'Confirm Delete',
            `<p>Are you sure you want to delete <strong>${itemName}</strong>? This action cannot be undone.</p>`,
            {
                icon: 'fas fa-exclamation-triangle',
                onConfirm: async () => {
                    if (onConfirm) {
                        return await onConfirm();
                    }
                },
                confirmText: 'Delete',
                cancelText: 'Cancel',
                confirmClass: 'btn-danger'
            }
        );
    },

    /**
     * Show alert dialog
     */
    alert(title, message, type = 'info') {
        const icons = {
            success: 'fas fa-check-circle text-success',
            error: 'fas fa-exclamation-circle text-danger',
            warning: 'fas fa-exclamation-triangle text-warning',
            info: 'fas fa-info-circle text-primary'
        };

        return this.show(title, `<p>${message}</p>`, {
            icon: icons[type],
            showFooter: false
        });
    }
};
