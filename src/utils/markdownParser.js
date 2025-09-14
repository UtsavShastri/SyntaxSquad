/**
 * Markdown Parser Utility
 * Handles markdown detection and parsing for message content
 */

export class MarkdownParser {
    constructor() {
        this.markdownPatterns = [
            /\*\*(.*?)\*\*/,          // **bold**
            /\*(.*?)\*/,              // *italic*
            /^#{1,6}\s/m,             // # headers
            /^[-*+]\s/m,              // - lists
            /^\d+\.\s/m,              // 1. numbered lists
            /`([^`]+)`/,              // `code`
            /```[\s\S]*?```/,         // ```code blocks```
            /\[([^\]]+)\]\([^\)]+\)/, // [links](url)
            /^>\s/m,                  // > blockquotes
            /^\|(.+)\|/m,             // | tables |
            /^---+$/m                 // --- horizontal rules
        ];

        this._configureMarked();
    }

    /**
     * Check if text contains markdown
     * @param {string} text - Text to check
     * @returns {boolean} True if text contains markdown
     */
    isMarkdown(text) {
        return this.markdownPatterns.some(pattern => pattern.test(text));
    }

    /**
     * Parse markdown text to HTML
     * @param {string} text - Markdown text
     * @returns {string} HTML output
     */
    parseMarkdown(text) {
        if (typeof marked !== 'undefined') {
            return marked.parse(text);
        } else {
            // Fallback to simple text formatting if marked is not available
            return this._simpleMarkdownParse(text);
        }
    }

    /**
     * Process message content (markdown or plain text)
     * @param {string} content - Message content
     * @returns {string} Processed HTML content
     */
    processContent(content) {
        if (this.isMarkdown(content)) {
            return this.parseMarkdown(content);
        } else {
            return this._processPlainText(content);
        }
    }

    /**
     * Configure marked library if available
     * @private
     */
    _configureMarked() {
        if (typeof marked !== 'undefined') {
            marked.setOptions({
                breaks: true,
                gfm: true,
                sanitize: false,
                smartLists: true,
                smartypants: true,
                highlight: function(code, lang) {
                    // Simple syntax highlighting could be added here
                    return code;
                }
            });
        }
    }

    /**
     * Simple markdown parsing fallback
     * @private
     */
    _simpleMarkdownParse(text) {
        return text
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\*(.*?)\*/g, '<em>$1</em>')
            .replace(/`(.*?)`/g, '<code>$1</code>')
            .replace(/^### (.*$)/gim, '<h3>$1</h3>')
            .replace(/^## (.*$)/gim, '<h2>$1</h2>')
            .replace(/^# (.*$)/gim, '<h1>$1</h1>')
            .replace(/^\* (.*$)/gim, '<li>$1</li>')
            .replace(/^\d+\. (.*$)/gim, '<li>$1</li>')
            .replace(/\n/g, '<br>');
    }

    /**
     * Process plain text (convert line breaks)
     * @private
     */
    _processPlainText(text) {
        return text.replace(/\n/g, '<br>');
    }

    /**
     * Sanitize HTML content (basic XSS prevention)
     * @param {string} html - HTML content
     * @returns {string} Sanitized HTML
     */
    sanitizeHTML(html) {
        const div = document.createElement('div');
        div.textContent = html;
        return div.innerHTML;
    }

    /**
     * Extract plain text from markdown
     * @param {string} markdown - Markdown text
     * @returns {string} Plain text
     */
    extractPlainText(markdown) {
        return markdown
            .replace(/\*\*(.*?)\*\*/g, '$1')
            .replace(/\*(.*?)\*/g, '$1')
            .replace(/`(.*?)`/g, '$1')
            .replace(/^#{1,6}\s/gm, '')
            .replace(/^[-*+]\s/gm, '')
            .replace(/^\d+\.\s/gm, '')
            .replace(/\[([^\]]+)\]\([^\)]+\)/g, '$1')
            .replace(/^>\s/gm, '')
            .trim();
    }

    /**
     * Get markdown statistics
     * @param {string} text - Text to analyze
     * @returns {Object} Statistics about the markdown content
     */
    getStats(text) {
        const stats = {
            hasMarkdown: this.isMarkdown(text),
            wordCount: text.split(/\s+/).length,
            characterCount: text.length,
            lineCount: text.split('\n').length,
            elements: {
                headers: (text.match(/^#{1,6}\s/gm) || []).length,
                lists: (text.match(/^[-*+]\s/gm) || []).length,
                codeBlocks: (text.match(/```[\s\S]*?```/g) || []).length,
                inlineCode: (text.match(/`[^`]+`/g) || []).length,
                links: (text.match(/\[([^\]]+)\]\([^\)]+\)/g) || []).length,
                bold: (text.match(/\*\*(.*?)\*\*/g) || []).length,
                italic: (text.match(/\*(.*?)\*/g) || []).length
            }
        };

        return stats;
    }
}