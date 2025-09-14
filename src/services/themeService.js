/**
 * Theme Service - Handles dark/light theme switching
 * Manages theme persistence and UI updates
 */

export class ThemeService {
    constructor() {
        this.currentTheme = 'light';
        this.themeKey = 'cropbot-theme';
        this.toggleButton = null;
        this.toggleButtonCollapsed = null;
    }

    /**
     * Initialize theme service
     */
    init() {
        // Load saved theme or detect system preference
        this.loadTheme();

        // Find theme toggle buttons
        this.toggleButton = document.getElementById('themeToggle');
        this.toggleButtonCollapsed = document.getElementById('themeToggleCollapsed');

        if (this.toggleButton) {
            this.toggleButton.addEventListener('click', () => this.toggleTheme());
        }

        if (this.toggleButtonCollapsed) {
            this.toggleButtonCollapsed.addEventListener('click', () => this.toggleTheme());
        }

        // Listen for system theme changes
        if (window.matchMedia) {
            const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
            mediaQuery.addListener((e) => this.handleSystemThemeChange(e));
        }

        // Apply initial theme
        this.applyTheme();

        console.log('Theme service initialized with theme:', this.currentTheme);
    }

    /**
     * Load theme from localStorage or detect system preference
     * @private
     */
    loadTheme() {
        // Check if user has a saved preference
        const savedTheme = localStorage.getItem(this.themeKey);

        if (savedTheme && (savedTheme === 'light' || savedTheme === 'dark')) {
            this.currentTheme = savedTheme;
        } else {
            // Detect system preference
            this.currentTheme = this.getSystemTheme();
        }
    }

    /**
     * Get system theme preference
     * @private
     * @returns {string} 'light' or 'dark'
     */
    getSystemTheme() {
        if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
            return 'dark';
        }
        return 'light';
    }

    /**
     * Apply the current theme to the document
     * @private
     */
    applyTheme() {
        const html = document.documentElement;

        if (this.currentTheme === 'dark') {
            html.setAttribute('data-theme', 'dark');
        } else {
            html.removeAttribute('data-theme');
        }

        // Update toggle button icon
        this.updateToggleIcon();

        // Save theme preference
        localStorage.setItem(this.themeKey, this.currentTheme);
    }

    /**
     * Update the theme toggle button icon
     * @private
     */
    updateToggleIcon() {
        const buttons = [this.toggleButton, this.toggleButtonCollapsed].filter(btn => btn);

        buttons.forEach(button => {
            const icon = button.querySelector('i');
            if (icon) {
                if (this.currentTheme === 'dark') {
                    icon.className = 'fas fa-sun';
                    button.title = 'Switch to light theme';
                    button.setAttribute('aria-label', 'Switch to light theme');
                } else {
                    icon.className = 'fas fa-moon';
                    button.title = 'Switch to dark theme';
                    button.setAttribute('aria-label', 'Switch to dark theme');
                }
            }
        });
    }

    /**
     * Toggle between light and dark themes
     */
    toggleTheme() {
        this.currentTheme = this.currentTheme === 'light' ? 'dark' : 'light';
        this.applyTheme();

        console.log('Theme switched to:', this.currentTheme);

        // Dispatch custom event for other components
        window.dispatchEvent(new CustomEvent('theme-changed', {
            detail: { theme: this.currentTheme }
        }));
    }

    /**
     * Set a specific theme
     * @param {string} theme - 'light' or 'dark'
     */
    setTheme(theme) {
        if (theme !== 'light' && theme !== 'dark') {
            console.warn('Invalid theme:', theme);
            return;
        }

        this.currentTheme = theme;
        this.applyTheme();

        console.log('Theme set to:', this.currentTheme);

        // Dispatch custom event
        window.dispatchEvent(new CustomEvent('theme-changed', {
            detail: { theme: this.currentTheme }
        }));
    }

    /**
     * Get current theme
     * @returns {string} Current theme ('light' or 'dark')
     */
    getTheme() {
        return this.currentTheme;
    }

    /**
     * Handle system theme change
     * @private
     */
    handleSystemThemeChange(mediaQuery) {
        // Only respond to system changes if user hasn't manually set a preference
        const savedTheme = localStorage.getItem(this.themeKey);
        if (!savedTheme) {
            this.currentTheme = mediaQuery.matches ? 'dark' : 'light';
            this.applyTheme();

            console.log('System theme changed to:', this.currentTheme);
        }
    }

    /**
     * Reset theme to system preference
     */
    resetToSystemTheme() {
        localStorage.removeItem(this.themeKey);
        this.currentTheme = this.getSystemTheme();
        this.applyTheme();

        console.log('Theme reset to system preference:', this.currentTheme);

        // Dispatch custom event
        window.dispatchEvent(new CustomEvent('theme-changed', {
            detail: { theme: this.currentTheme }
        }));
    }

    /**
     * Get theme statistics
     * @returns {Object} Theme statistics
     */
    getStats() {
        return {
            currentTheme: this.currentTheme,
            systemTheme: this.getSystemTheme(),
            hasCustomPreference: localStorage.getItem(this.themeKey) !== null
        };
    }

    /**
     * Destroy theme service and cleanup
     */
    destroy() {
        if (this.toggleButton) {
            this.toggleButton.removeEventListener('click', () => this.toggleTheme());
        }

        if (this.toggleButtonCollapsed) {
            this.toggleButtonCollapsed.removeEventListener('click', () => this.toggleTheme());
        }

        console.log('Theme service destroyed');
    }
}