/**
 * Conversation Service - Manages conversation history and context
 * Responsible for maintaining chat history and context management
 */

import { CHAT_CONFIG } from '../config/constants.js';

export class ConversationService {
    constructor() {
        this.history = [];
        this.maxHistoryLength = CHAT_CONFIG.MAX_HISTORY_LENGTH;
    }

    /**
     * Add message to conversation history
     * @param {string} role - 'user' or 'assistant'
     * @param {string} message - The message content
     */
    addMessage(role, message) {
        this.history.push({
            role: role,
            message: message,
            timestamp: Date.now()
        });

        this._trimHistory();
    }

    /**
     * Get conversation history
     * @returns {Array} Conversation history
     */
    getHistory() {
        return [...this.history];
    }

    /**
     * Clear conversation history
     */
    clearHistory() {
        this.history = [];
    }

    /**
     * Get recent conversation context for display
     * @param {number} limit - Number of recent exchanges to return
     * @returns {string} Formatted context summary
     */
    getContextSummary(limit = 6) {
        if (this.history.length === 0) {
            return "No previous conversation";
        }

        const recentExchanges = this.history.slice(-limit);
        return recentExchanges.map(entry =>
            `${entry.role === 'user' ? 'Farmer' : 'CropBot'}: ${entry.message.substring(0, 100)}...`
        ).join('\n');
    }

    /**
     * Get conversation statistics
     * @returns {Object} Statistics about the conversation
     */
    getStats() {
        const userMessages = this.history.filter(entry => entry.role === 'user').length;
        const botMessages = this.history.filter(entry => entry.role === 'assistant').length;
        const totalMessages = this.history.length;

        return {
            userMessages,
            botMessages,
            totalMessages,
            conversationStartTime: this.history.length > 0 ? this.history[0].timestamp : null,
            lastMessageTime: this.history.length > 0 ? this.history[this.history.length - 1].timestamp : null
        };
    }

    /**
     * Check if conversation has context
     * @returns {boolean}
     */
    hasContext() {
        return this.history.length > 0;
    }

    /**
     * Trim history to maintain performance
     * @private
     */
    _trimHistory() {
        if (this.history.length > this.maxHistoryLength * 2) {
            this.history = this.history.slice(-this.maxHistoryLength * 2);
        }
    }

    /**
     * Export conversation for analysis or backup
     * @returns {Object} Exportable conversation data
     */
    export() {
        return {
            history: this.getHistory(),
            stats: this.getStats(),
            exportTime: Date.now()
        };
    }

    /**
     * Import conversation from backup
     * @param {Object} conversationData - Exported conversation data
     */
    import(conversationData) {
        if (conversationData && conversationData.history) {
            this.history = conversationData.history;
            this._trimHistory();
        }
    }
}