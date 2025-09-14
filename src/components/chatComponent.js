/**
 * Chat Component - Main chat interface component
 * Orchestrates all chat-related functionality
 */

import { AIService } from '../services/aiService.js';
import { ConversationService } from '../services/conversationService.js';
import { VoiceService } from '../services/voiceService.js';
import { MarkdownParser } from '../utils/markdownParser.js';
import { DOMHelpers } from '../utils/domHelpers.js';
import { MESSAGES, CHAT_CONFIG } from '../config/constants.js';

export class ChatComponent {
    constructor() {
        this.aiService = new AIService();
        this.conversationService = new ConversationService();
        this.voiceService = new VoiceService();
        this.markdownParser = new MarkdownParser();

        this.elements = this._getElements();
        this.isProcessing = false;

        this._bindEvents();
        this._initializeVoiceService();
    }

    /**
     * Get DOM elements
     * @private
     */
    _getElements() {
        return {
            messageInput: DOMHelpers.querySelector('#messageInput'),
            sendBtn: DOMHelpers.querySelector('#sendBtn'),
            voiceBtn: DOMHelpers.querySelector('#voiceBtn'),
            chatMessages: DOMHelpers.querySelector('#chatMessages'),
            connectionStatus: DOMHelpers.querySelector('#connectionStatus')
        };
    }

    /**
     * Bind event listeners
     * @private
     */
    _bindEvents() {
        // Input events
        if (this.elements.messageInput) {
            DOMHelpers.addEventListener(this.elements.messageInput, 'keypress', (e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    this.sendMessage();
                }
            });

            DOMHelpers.addEventListener(this.elements.messageInput, 'input',
                DOMHelpers.debounce(() => this._adjustInputHeight(), 100)
            );
        }

        // Button events
        if (this.elements.sendBtn) {
            DOMHelpers.addEventListener(this.elements.sendBtn, 'click', () => this.sendMessage());
        }

        if (this.elements.voiceBtn) {
            DOMHelpers.addEventListener(this.elements.voiceBtn, 'click', () => this.toggleVoice());
        }
    }

    /**
     * Initialize voice service
     * @private
     */
    _initializeVoiceService() {
        if (!this.voiceService.getStatus().isSupported) {
            if (this.elements.voiceBtn) {
                this.elements.voiceBtn.style.display = 'none';
            }
            return;
        }

        this.voiceService.addEventListener('start', () => {
            this._updateVoiceUI(true);
            this._updateConnectionStatus('listening', 'Listening...');
        });

        this.voiceService.addEventListener('result', ({ transcript }) => {
            if (this.elements.messageInput) {
                this.elements.messageInput.value = transcript;
                this.elements.messageInput.focus();
            }
        });

        this.voiceService.addEventListener('error', ({ error }) => {
            this._updateVoiceUI(false);
            this.addMessage(MESSAGES.VOICE_ERROR, 'bot');
        });

        this.voiceService.addEventListener('end', () => {
            this._updateVoiceUI(false);
            this._updateConnectionStatus('online', 'AI-Powered');
        });
    }

    /**
     * Send message to AI
     */
    async sendMessage() {
        if (this.isProcessing || !this.elements.messageInput) return;

        const message = this.elements.messageInput.value.trim();
        if (!message) return;

        if (message.length > CHAT_CONFIG.MAX_MESSAGE_LENGTH) {
            this.addMessage(`Message too long. Maximum ${CHAT_CONFIG.MAX_MESSAGE_LENGTH} characters allowed.`, 'bot');
            return;
        }

        this.isProcessing = true;
        this._toggleSendButton(false);

        // Add user message
        this.addMessage(message, 'user');
        this.elements.messageInput.value = '';
        this._adjustInputHeight();

        // Show typing indicator
        this._showTypingIndicator();

        try {
            // Get AI response
            const history = this.conversationService.getHistory();
            const response = await this.aiService.generateResponse(message, history);

            // Add messages to conversation history
            this.conversationService.addMessage('user', message);
            this.conversationService.addMessage('assistant', response);

            // Hide typing indicator and show response
            this._hideTypingIndicator();
            this.addMessage(response, 'bot');

            this._updateConnectionStatus('online', 'AI-Powered');
        } catch (error) {
            console.error('Chat Error:', error);
            this._hideTypingIndicator();
            this.addMessage(MESSAGES.AI_CONNECTION_ERROR, 'bot');
            this._updateConnectionStatus('offline', 'Offline Mode');
        } finally {
            this.isProcessing = false;
            this._toggleSendButton(true);
        }
    }

    /**
     * Send quick message
     * @param {string} message - Quick message to send
     */
    sendQuickMessage(message) {
        if (this.elements.messageInput) {
            this.elements.messageInput.value = message;
            this.sendMessage();
        }
    }

    /**
     * Add message to chat
     * @param {string} content - Message content
     * @param {string} sender - 'user' or 'bot'
     */
    addMessage(content, sender) {
        if (!this.elements.chatMessages) return;

        // Hide welcome message on first user interaction
        if (sender === 'user') {
            const welcomeMessage = DOMHelpers.querySelector('.welcome-message');
            if (welcomeMessage) {
                welcomeMessage.style.display = 'none';
            }
        }

        const messageElement = this._createMessageElement(content, sender);
        this.elements.chatMessages.appendChild(messageElement);

        // Scroll to bottom
        DOMHelpers.scrollToBottom(this.elements.chatMessages);
    }

    /**
     * Toggle voice input
     */
    async toggleVoice() {
        if (!this.voiceService.getStatus().isSupported) {
            this.addMessage(MESSAGES.VOICE_NOT_SUPPORTED, 'bot');
            return;
        }

        try {
            await this.voiceService.toggleListening();
        } catch (error) {
            this.addMessage(error.message, 'bot');
        }
    }

    /**
     * Clear chat conversation
     */
    clearConversation() {
        this.conversationService.clearHistory();

        if (this.elements.chatMessages) {
            this.elements.chatMessages.innerHTML = this._getWelcomeHTML();
        }
    }

    /**
     * Create message element
     * @private
     */
    _createMessageElement(content, sender) {
        const messageDiv = DOMHelpers.createElement('div', {
            className: `message ${sender}-message message-enter`
        });

        // Create avatar
        const avatar = DOMHelpers.createElement('div', {
            className: 'message-avatar'
        });

        if (sender === 'bot') {
            avatar.innerHTML = '<i class="fas fa-seedling"></i>';
        } else {
            avatar.textContent = 'U';
        }

        // Create message content
        const messageContent = DOMHelpers.createElement('div', {
            className: 'message-content'
        });

        const processedContent = this.markdownParser.processContent(content);
        messageContent.innerHTML = processedContent;

        messageDiv.appendChild(avatar);
        messageDiv.appendChild(messageContent);

        // Remove entry animation class after it finishes to avoid reflows
        try {
            messageDiv.addEventListener('animationend', () => {
                messageDiv.classList.remove('message-enter');
            }, { once: true });
        } catch (e) {}

        return messageDiv;
    }

    /**
     * Show typing indicator
     * @private
     */
    _showTypingIndicator() {
        if (!this.elements.chatMessages) return;

        const typingDiv = DOMHelpers.createElement('div', {
            className: 'typing-indicator',
            id: 'typingIndicator'
        });

        const avatar = DOMHelpers.createElement('div', {
            className: 'message-avatar'
        });
        avatar.innerHTML = '<i class="fas fa-seedling"></i>';

        const typingDots = DOMHelpers.createElement('div', {
            className: 'typing-dots'
        });

        for (let i = 0; i < 3; i++) {
            const dot = DOMHelpers.createElement('div', {
                className: 'typing-dot'
            });
            typingDots.appendChild(dot);
        }

        typingDiv.appendChild(avatar);
        typingDiv.appendChild(typingDots);
        this.elements.chatMessages.appendChild(typingDiv);

        DOMHelpers.scrollToBottom(this.elements.chatMessages);
    }

    /**
     * Hide typing indicator
     * @private
     */
    _hideTypingIndicator() {
        const indicator = DOMHelpers.querySelector('#typingIndicator');
        if (indicator) {
            indicator.remove();
        }
    }

    /**
     * Update voice UI state
     * @private
     */
    _updateVoiceUI(isListening) {
        if (!this.elements.voiceBtn) return;

        DOMHelpers.toggleClass(this.elements.voiceBtn, 'listening', isListening);

        const icon = this.elements.voiceBtn.querySelector('i');
        if (icon) {
            icon.className = isListening ? 'fas fa-stop' : 'fas fa-microphone';
        }
    }

    /**
     * Update connection status
     * @private
     */
    _updateConnectionStatus(status, text) {
        if (this.elements.connectionStatus) {
            this.elements.connectionStatus.textContent = text;
        }
    }

    /**
     * Toggle send button state
     * @private
     */
    _toggleSendButton(enabled) {
        if (this.elements.sendBtn) {
            this.elements.sendBtn.disabled = !enabled;
        }
    }

    /**
     * Adjust input height based on content
     * @private
     */
    _adjustInputHeight() {
        if (!this.elements.messageInput) return;

        const input = this.elements.messageInput;
        input.style.height = 'auto';
        const newHeight = Math.min(input.scrollHeight, CHAT_CONFIG.MAX_CHAT_HEIGHT);
        input.style.height = `${newHeight}px`;
    }

    /**
     * Get welcome message HTML
     * @private
     */
    _getWelcomeHTML() {
        return `
            <div class="welcome-message">
                <h1>${MESSAGES.WELCOME_TITLE}</h1>
                <p>${MESSAGES.WELCOME_DESCRIPTION}</p>

                <div class="welcome-features">
                    <div class="feature-card">
                        <i class="fas fa-seedling"></i>
                        <h3>Crop Selection</h3>
                        <p>Get personalized crop recommendations based on season, soil, and location</p>
                    </div>
                    <div class="feature-card">
                        <i class="fas fa-bug"></i>
                        <h3>Pest Management</h3>
                        <p>Identify and control pests using organic and sustainable methods</p>
                    </div>
                    <div class="feature-card">
                        <i class="fas fa-tint"></i>
                        <h3>Irrigation Guidance</h3>
                        <p>Optimize water usage with smart irrigation scheduling and techniques</p>
                    </div>
                    <div class="feature-card">
                        <i class="fas fa-chart-line"></i>
                        <h3>Market Intelligence</h3>
                        <p>Stay updated with current market prices and selling strategies</p>
                    </div>
                </div>
            </div>
        `;
    }

    /**
     * Get conversation statistics
     * @returns {Object} Conversation stats
     */
    getStats() {
        return this.conversationService.getStats();
    }

    /**
     * Destroy component and cleanup resources
     */
    destroy() {
        this.voiceService.destroy();
        this.isProcessing = false;
    }
}
