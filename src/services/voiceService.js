/**
 * Voice Service - Handles voice recognition functionality
 * Responsible for managing speech-to-text capabilities
 */

import { MESSAGES } from '../config/constants.js';

export class VoiceService {
    constructor() {
        this.recognition = null;
        this.isListening = false;
        this.isSupported = this._checkSupport();

        if (this.isSupported) {
            this._initializeRecognition();
        }
    }

    /**
     * Check if voice recognition is supported
     * @private
     */
    _checkSupport() {
        return 'webkitSpeechRecognition' in window || 'SpeechRecognition' in window;
    }

    /**
     * Initialize speech recognition
     * @private
     */
    _initializeRecognition() {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        this.recognition = new SpeechRecognition();

        this.recognition.continuous = false;
        this.recognition.interimResults = false;
        this.recognition.lang = 'en-US';

        this._bindEvents();
    }

    /**
     * Bind recognition events
     * @private
     */
    _bindEvents() {
        this.recognition.onstart = () => {
            this.isListening = true;
            this._triggerEvent('start');
        };

        this.recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            this._triggerEvent('result', { transcript });
        };

        this.recognition.onerror = (event) => {
            console.error('Voice recognition error:', event.error);
            this._triggerEvent('error', { error: event.error });
        };

        this.recognition.onend = () => {
            this.isListening = false;
            this._triggerEvent('end');
        };
    }

    /**
     * Start voice recognition
     * @returns {Promise<boolean>} Success status
     */
    async startListening() {
        if (!this.isSupported) {
            throw new Error(MESSAGES.VOICE_NOT_SUPPORTED);
        }

        if (this.isListening) {
            return false;
        }

        try {
            this.recognition.start();
            return true;
        } catch (error) {
            console.error('Error starting voice recognition:', error);
            throw new Error(MESSAGES.VOICE_START_ERROR);
        }
    }

    /**
     * Stop voice recognition
     */
    stopListening() {
        if (this.recognition && this.isListening) {
            this.recognition.stop();
        }
    }

    /**
     * Toggle voice recognition
     * @returns {Promise<boolean>} New listening state
     */
    async toggleListening() {
        if (this.isListening) {
            this.stopListening();
            return false;
        } else {
            await this.startListening();
            return true;
        }
    }

    /**
     * Get voice recognition status
     * @returns {Object} Status information
     */
    getStatus() {
        return {
            isSupported: this.isSupported,
            isListening: this.isListening,
            language: this.recognition ? this.recognition.lang : null
        };
    }

    /**
     * Set language for voice recognition
     * @param {string} language - Language code (e.g., 'en-US', 'hi-IN')
     */
    setLanguage(language) {
        if (this.recognition) {
            this.recognition.lang = language;
        }
    }

    /**
     * Event system for voice service
     * @private
     */
    _eventListeners = {};

    /**
     * Add event listener
     * @param {string} event - Event name
     * @param {Function} callback - Callback function
     */
    addEventListener(event, callback) {
        if (!this._eventListeners[event]) {
            this._eventListeners[event] = [];
        }
        this._eventListeners[event].push(callback);
    }

    /**
     * Remove event listener
     * @param {string} event - Event name
     * @param {Function} callback - Callback function
     */
    removeEventListener(event, callback) {
        if (this._eventListeners[event]) {
            this._eventListeners[event] = this._eventListeners[event].filter(cb => cb !== callback);
        }
    }

    /**
     * Trigger event
     * @private
     */
    _triggerEvent(event, data = {}) {
        if (this._eventListeners[event]) {
            this._eventListeners[event].forEach(callback => callback(data));
        }
    }

    /**
     * Cleanup resources
     */
    destroy() {
        if (this.recognition) {
            this.recognition.abort();
            this.recognition = null;
        }
        this._eventListeners = {};
    }
}