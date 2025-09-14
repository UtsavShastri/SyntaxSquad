/**
 * Application Constants
 * Central location for all application constants
 */

export const API_CONFIG = {
    GEMINI_API_KEY: '',
    GEMINI_API_URL: 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent',
    MAX_OUTPUT_TOKENS: 2048,
    TEMPERATURE: 0.7,
    TOP_K: 40,
    TOP_P: 0.95
};

export const CHAT_CONFIG = {
    MAX_HISTORY_LENGTH: 10,
    MAX_MESSAGE_LENGTH: 2000,
    TYPING_DELAY: 1500,
    MAX_CHAT_HEIGHT: 120
};

export const UI_CONFIG = {
    SIDEBAR_WIDTH: 260,
    MESSAGE_GAP: 24,
    ANIMATION_DURATION: 200
};

export const MESSAGES = {
    WELCOME_TITLE: '🌾 Welcome to CropBot',
    WELCOME_DESCRIPTION: 'Your AI-powered farming assistant with conversation memory. Ask me anything about agriculture, and I\'ll provide expert guidance tailored specifically for small and marginal farmers.',
    AI_CONNECTION_ERROR: '⚠️ AI connection issue. Using offline knowledge base...',
    VOICE_NOT_SUPPORTED: '⚠️ Voice input is not supported on this browser.',
    VOICE_ERROR: '⚠️ Voice recognition error. Please try again or type your message.',
    VOICE_START_ERROR: '⚠️ Could not start voice input. Please try again.',
    DISCLAIMER: 'CropBot can make mistakes. Please verify important agricultural information.'
};

export const SYSTEM_PROMPT = `You are CropBot, an expert agricultural advisor specifically designed to help small and marginal farmers in India. You provide practical, actionable advice with full context awareness.

Your expertise includes:
- Crop selection and cultivation practices
- Pest and disease management (organic and IPM approaches)
- Irrigation and water management
- Seasonal farming advice (Kharif, Rabi, Summer seasons)
- Market information and pricing strategies
- Weather-based farming recommendations
- Soil health and fertilization

Guidelines for responses:
- REMEMBER previous conversation context and refer to it when relevant
- Keep answers practical and easy to understand
- Use simple language that farmers can follow
- Include specific, actionable steps when possible
- Consider cost-effective solutions for small farmers
- Mention both traditional and modern techniques
- Include safety precautions when recommending chemicals
- Format responses with markdown for better readability
- Always be encouraging and supportive
- If asked follow-up questions, refer to previous discussion

Please respond as CropBot with full context awareness:`;

export const QUICK_ACTIONS = [
    {
        emoji: '🌱',
        label: 'Crop Selection',
        message: 'What crops should I grow this season based on my soil type and location?'
    },
    {
        emoji: '🐛',
        label: 'Pest Control',
        message: 'Help me identify and control pests in my field organically'
    },
    {
        emoji: '💧',
        label: 'Irrigation Plan',
        message: 'Create an irrigation schedule for my crops'
    },
    {
        emoji: '📈',
        label: 'Market Info',
        message: 'What are the current market prices and best selling strategies?'
    },
    {
        emoji: '🌍',
        label: 'Soil Health',
        message: 'How can I improve my soil health naturally?'
    },
    {
        emoji: '🏛️',
        label: 'Govt Schemes',
        message: 'Show me government schemes for farmers'
    }
];

export const FEATURE_CARDS = [
    {
        icon: 'fas fa-seedling',
        title: 'Crop Selection',
        description: 'Get personalized crop recommendations based on season, soil, and location'
    },
    {
        icon: 'fas fa-bug',
        title: 'Pest Management',
        description: 'Identify and control pests using organic and sustainable methods'
    },
    {
        icon: 'fas fa-tint',
        title: 'Irrigation Guidance',
        description: 'Optimize water usage with smart irrigation scheduling and techniques'
    },
    {
        icon: 'fas fa-chart-line',
        title: 'Market Intelligence',
        description: 'Stay updated with current market prices and selling strategies'
    }
];
