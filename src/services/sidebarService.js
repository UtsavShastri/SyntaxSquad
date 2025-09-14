/**
 * Sidebar Service - Handles sidebar toggle functionality
 * Manages sidebar state and responsive behavior
 */

export class SidebarService {
    constructor() {
        this.isCollapsed = false;
        this.sidebarKey = 'cropbot-sidebar-state';
        this.toggleButton = null;
        this.container = null;
        this.sidebar = null;
    }

    /**
     * Initialize sidebar service
     */
    init() {
        // Find DOM elements
        this.toggleButton = document.getElementById('sidebarToggle');
        this.closeButton = document.getElementById('sidebarClose');
        this.container = document.querySelector('.container');
        this.sidebar = document.querySelector('.sidebar');

        if (!this.toggleButton || !this.container || !this.sidebar) {
            console.warn('Sidebar elements not found');
            return;
        }

        // Load saved state
        this.loadState();

        // Add event listeners
        this.toggleButton.addEventListener('click', () => this.toggle());
        if (this.closeButton) {
            this.closeButton.addEventListener('click', () => this.collapse());
        }

        // Handle window resize
        window.addEventListener('resize', () => this.handleResize());

        // Apply initial state
        this.applyState();

        console.log('Sidebar service initialized');
    }

    /**
     * Load sidebar state from localStorage
     * @private
     */
    loadState() {
        const savedState = localStorage.getItem(this.sidebarKey);

        // Default behavior
        if (savedState !== null) {
            this.isCollapsed = savedState === 'true';
        } else {
            this.isCollapsed = false; // Default to open
        }
    }

    /**
     * Save sidebar state to localStorage
     * @private
     */
    saveState() {
        localStorage.setItem(this.sidebarKey, this.isCollapsed.toString());
    }

    /**
     * Apply current sidebar state to DOM
     * @private
     */
    applyState() {
        if (this.isCollapsed) {
            this.container.classList.add('sidebar-collapsed');
            this.updateToggleIcon('open');
        } else {
            this.container.classList.remove('sidebar-collapsed');
            this.updateToggleIcon('close');
        }

        this.saveState();
    }

    /**
     * Update toggle button icon
     * @private
     * @param {string} state - 'open' or 'close'
     */
    updateToggleIcon(state) {
        if (!this.toggleButton) return;

        // Update title and aria-label based on state
        if (state === 'open') {
            this.toggleButton.title = 'Open sidebar';
            this.toggleButton.setAttribute('aria-label', 'Open sidebar');
        } else {
            this.toggleButton.title = 'Close sidebar';
            this.toggleButton.setAttribute('aria-label', 'Close sidebar');
        }
    }

    /**
     * Toggle sidebar visibility
     */
    toggle() {
        this.isCollapsed = !this.isCollapsed;
        this.applyState();

        console.log('Sidebar toggled:', this.isCollapsed ? 'collapsed' : 'expanded');

        // Dispatch custom event
        window.dispatchEvent(new CustomEvent('sidebar-toggled', {
            detail: { isCollapsed: this.isCollapsed }
        }));
    }

    /**
     * Collapse sidebar
     */
    collapse() {
        if (!this.isCollapsed) {
            this.toggle();
        }
    }

    /**
     * Expand sidebar
     */
    expand() {
        if (this.isCollapsed) {
            this.toggle();
        }
    }

    /**
     * Handle window resize
     * @private
     */
    handleResize() {
        const isMobile = window.innerWidth <= 768;

        if (isMobile && !this.isCollapsed) {
            // Auto-collapse on mobile
            this.isCollapsed = true;
            this.applyState();
        }
    }

    /**
     * Get current sidebar state
     * @returns {boolean} Whether sidebar is collapsed
     */
    isCollapsedState() {
        return this.isCollapsed;
    }

    /**
     * Get sidebar statistics
     * @returns {Object} Sidebar statistics
     */
    getStats() {
        return {
            isCollapsed: this.isCollapsed,
            isMobile: window.innerWidth <= 768,
            hasCustomState: localStorage.getItem(this.sidebarKey) !== null
        };
    }

    /**
     * Reset sidebar state
     */
    reset() {
        localStorage.removeItem(this.sidebarKey);
        this.isCollapsed = window.innerWidth <= 768;
        this.applyState();

        console.log('Sidebar state reset');
    }

    /**
     * Destroy sidebar service and cleanup
     */
    destroy() {
        if (this.toggleButton) {
            this.toggleButton.removeEventListener('click', () => this.toggle());
        }

        window.removeEventListener('resize', () => this.handleResize());

        console.log('Sidebar service destroyed');
    }
}