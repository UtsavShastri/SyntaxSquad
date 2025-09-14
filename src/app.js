/**
 * Main Application Entry Point
 * Initializes and orchestrates all application components
 */

import { ChatComponent } from './components/chatComponent.js';
import { ThemeService } from './services/themeService.js';
import { SidebarService } from './services/sidebarService.js';
import { DOMHelpers } from './utils/domHelpers.js';
import { QUICK_ACTIONS } from './config/constants.js';

class CropBotApplication {
    constructor() {
        this.chatComponent = null;
        this.themeService = null;
        this.sidebarService = null;
        this.isInitialized = false;
    }

    /**
     * Initialize the application
     */
    async init() {
        if (this.isInitialized) return;

        try {
            // Wait for DOM to be ready
            if (document.readyState === 'loading') {
                await new Promise(resolve => {
                    document.addEventListener('DOMContentLoaded', resolve);
                });
            }

            // Initialize theme service first
            this.themeService = new ThemeService();
            this.themeService.init();

            // Initialize sidebar service
            this.sidebarService = new SidebarService();
            this.sidebarService.init();

            // Initialize components
            this.chatComponent = new ChatComponent();

            // Initialize quick actions
            this._initializeQuickActions();

            // Initialize global event handlers
            this._initializeGlobalHandlers();

            // Set up error handling
            this._setupErrorHandling();

            this.isInitialized = true;
            console.log('CropBot Application initialized successfully');

        } catch (error) {
            console.error('Failed to initialize CropBot Application:', error);
            this._showInitializationError();
        }
    }

    /**
     * Initialize quick action buttons
     * @private
     */
    _initializeQuickActions() {
        const quickActionButtons = DOMHelpers.querySelectorAll('.quick-btn');

        quickActionButtons.forEach((button, index) => {
            if (QUICK_ACTIONS[index]) {
                const action = QUICK_ACTIONS[index];

                DOMHelpers.addEventListener(button, 'click', () => {
                    if (this.chatComponent) {
                        this.chatComponent.sendQuickMessage(action.message);
                    }
                });
            }
        });
    }

    /**
     * Initialize global event handlers
     * @private
     */
    _initializeGlobalHandlers() {
        // Global keyboard shortcuts
        DOMHelpers.addEventListener(document, 'keydown', (e) => {
            // Ctrl/Cmd + Enter to send message
            if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
                e.preventDefault();
                if (this.chatComponent) {
                    this.chatComponent.sendMessage();
                }
            }

            // Escape to focus input
            if (e.key === 'Escape') {
                const input = DOMHelpers.querySelector('#messageInput');
                if (input) {
                    input.focus();
                }
            }
        });

        // Handle visibility changes (pause/resume functionality)
        DOMHelpers.addEventListener(document, 'visibilitychange', () => {
            if (document.hidden) {
                this._onApplicationPause();
            } else {
                this._onApplicationResume();
            }
        });

        // Handle online/offline status
        DOMHelpers.addEventListener(window, 'online', () => {
            this._onConnectionStatusChange(true);
        });

        DOMHelpers.addEventListener(window, 'offline', () => {
            this._onConnectionStatusChange(false);
        });
    }

    /**
     * Setup global error handling
     * @private
     */
    _setupErrorHandling() {
        // Handle unhandled promise rejections
        DOMHelpers.addEventListener(window, 'unhandledrejection', (event) => {
            console.error('Unhandled promise rejection:', event.reason);
            this._handleError(event.reason);
        });

        // Handle JavaScript errors
        DOMHelpers.addEventListener(window, 'error', (event) => {
            console.error('JavaScript error:', event.error);
            this._handleError(event.error);
        });
    }

    /**
     * Handle application errors
     * @private
     */
    _handleError(error) {
        // Log error for debugging
        console.error('Application error:', error);

        // Show user-friendly error message
        if (this.chatComponent && error.message) {
            this.chatComponent.addMessage(`⚠️ An error occurred: ${error.message}`, 'bot');
        }
    }

    /**
     * Handle application pause (when tab becomes inactive)
     * @private
     */
    _onApplicationPause() {
        console.log('Application paused');
        // Could pause voice recognition, animations, etc.
    }

    /**
     * Handle application resume (when tab becomes active)
     * @private
     */
    _onApplicationResume() {
        console.log('Application resumed');
        // Could resume voice recognition, check for updates, etc.
    }

    /**
     * Handle connection status changes
     * @private
     */
    _onConnectionStatusChange(isOnline) {
        console.log(`Connection status changed: ${isOnline ? 'online' : 'offline'}`);

        if (this.chatComponent) {
            const status = isOnline ? 'AI-Powered' : 'Offline Mode';
            // The chat component will handle the UI update
        }
    }

    /**
     * Show initialization error
     * @private
     */
    _showInitializationError() {
        const container = DOMHelpers.querySelector('.container');
        if (container) {
            container.innerHTML = `
                <div class="error-container" style="display: flex; align-items: center; justify-content: center; height: 100vh; padding: 20px; text-align: center;">
                    <div>
                        <h1>⚠️ Initialization Error</h1>
                        <p>Failed to initialize CropBot. Please refresh the page and try again.</p>
                        <button onclick="window.location.reload()" style="padding: 10px 20px; margin-top: 20px; cursor: pointer;">
                            Refresh Page
                        </button>
                    </div>
                </div>
            `;
        }
    }

    /**
     * Clear conversation
     */
    clearChat() {
        if (this.chatComponent) {
            this.chatComponent.clearConversation();
        }
    }

    /**
     * Get application statistics
     * @returns {Object} Application statistics
     */
    getStats() {
        const stats = {
            isInitialized: this.isInitialized,
            timestamp: Date.now()
        };

        if (this.chatComponent) {
            stats.conversation = this.chatComponent.getStats();
        }

        return stats;
    }

    /**
     * Destroy application and cleanup resources
     */
    destroy() {
        if (this.chatComponent) {
            this.chatComponent.destroy();
        }

        if (this.themeService) {
            this.themeService.destroy();
        }

        if (this.sidebarService) {
            this.sidebarService.destroy();
        }

        this.isInitialized = false;
        console.log('CropBot Application destroyed');
    }
}

// Create global application instance
const cropBotApp = new CropBotApplication();

// Global functions for backward compatibility
window.sendQuickMessage = (message) => {
    if (cropBotApp.chatComponent) {
        cropBotApp.chatComponent.sendQuickMessage(message);
    }
};

window.clearChat = () => {
    cropBotApp.clearChat();
};

window.toggleVoiceInput = () => {
    if (cropBotApp.chatComponent) {
        cropBotApp.chatComponent.toggleVoice();
    }
};

window.toggleTheme = () => {
    if (cropBotApp.themeService) {
        cropBotApp.themeService.toggleTheme();
    }
};

window.toggleSidebar = () => {
    if (cropBotApp.sidebarService) {
        cropBotApp.sidebarService.toggle();
    }
};

// Initialize application when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => cropBotApp.init());
} else {
    cropBotApp.init();
}

// Export for debugging and external access
window.CropBotApp = cropBotApp;

export default CropBotApplication;