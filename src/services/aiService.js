/**
 * AI Service - Handles all AI/API related functionality
 * Responsible for communicating with the Gemini API
 */

import { API_CONFIG, SYSTEM_PROMPT } from '../config/constants.js';

export class AIService {
    constructor() {
        // Prefer user-provided key from localStorage, fallback to configured default
        try {
            const stored = localStorage.getItem('cropbot-api-key');
            this.apiKey = stored && stored.trim() ? stored.trim() : API_CONFIG.GEMINI_API_KEY;
        } catch (_) {
            this.apiKey = API_CONFIG.GEMINI_API_KEY;
        }
        this.apiUrl = API_CONFIG.GEMINI_API_URL;
    }

    /**
     * Generate AI response with conversation context
     * @param {string} userMessage - The user's message
     * @param {Array} conversationHistory - Previous conversation history
     * @returns {Promise<string>} AI response
     */
    async generateResponse(userMessage, conversationHistory = []) {
        try {
            const contents = this._buildConversationContext(userMessage, conversationHistory);
            const requestBody = this._buildRequestBody(contents);

            const response = await this._makeAPICall(requestBody);
            return this._extractResponseText(response);
        } catch (error) {
            console.error('AI Service Error:', error);
            throw new Error(`AI request failed: ${error.message}`);
        }
    }

    /**
     * Build conversation context for API request
     * @private
     */
    _buildConversationContext(userMessage, history) {
        const contents = [];

        // Add system prompt as a priming message
        contents.push({
            role: "user",
            parts: [{ text: SYSTEM_PROMPT }]
        });

        // Add conversation history
        history.forEach(entry => {
            contents.push({
                role: entry.role === 'user' ? 'user' : 'model',
                parts: [{ text: entry.message }]
            });
        });

        // Add current user message
        contents.push({
            role: "user",
            parts: [{ text: userMessage }]
        });

        return contents;
    }

    /**
     * Build API request body
     * @private
     */
    _buildRequestBody(contents) {
        return {
            contents: contents,
            generationConfig: {
                temperature: API_CONFIG.TEMPERATURE,
                topK: API_CONFIG.TOP_K,
                topP: API_CONFIG.TOP_P,
                maxOutputTokens: API_CONFIG.MAX_OUTPUT_TOKENS
            }
        };
    }

    /**
     * Make API call to Gemini
     * @private
     */
    async _makeAPICall(requestBody) {
        if (!this.apiKey || !this.apiKey.trim()) {
            throw new Error('Missing API key. Click the "API Key" button in the sidebar to set your Gemini API key.');
        }
        const response = await fetch(this.apiUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-goog-api-key': this.apiKey
            },
            body: JSON.stringify(requestBody)
        });

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }

        return response.json();
    }

    /**
     * Extract text from API response
     * @private
     */
    _extractResponseText(response) {
        const candidates = response && response.candidates ? response.candidates : [];
        if (!candidates.length) {
            throw new Error('No response generated from AI');
        }

        // Prefer the first candidate, but concatenate all text parts in it
        const first = candidates[0];
        const parts = (first && first.content && Array.isArray(first.content.parts)) ? first.content.parts : [];
        const textFromParts = parts
            .map(p => (p && typeof p.text === 'string') ? p.text : '')
            .join('');

        if (textFromParts && textFromParts.trim()) {
            return textFromParts;
        }

        // Fallback: concatenate text from all candidates if needed
        const all = candidates.map(c => (c && c.content && Array.isArray(c.content.parts))
            ? c.content.parts.map(p => (p && typeof p.text === 'string') ? p.text : '').join('')
            : '').filter(Boolean).join('\n\n');
        if (all && all.trim()) return all;

        throw new Error('AI returned no text content');
    }

    /**
     * Check if API is available
     * @returns {Promise<boolean>}
     */
    async checkConnection() {
        try {
            await this.generateResponse("Hello", []);
            return true;
        } catch (error) {
            console.warn('AI Service connection check failed:', error);
            return false;
        }
    }
}
