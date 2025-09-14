/**
 * DOM Helper Utilities
 * Common DOM manipulation and utility functions
 */

export class DOMHelpers {
    /**
     * Create element with attributes and content
     * @param {string} tag - HTML tag name
     * @param {Object} attributes - Element attributes
     * @param {string|Element} content - Element content
     * @returns {Element} Created element
     */
    static createElement(tag, attributes = {}, content = '') {
        const element = document.createElement(tag);

        // Set attributes
        Object.keys(attributes).forEach(key => {
            if (key === 'className') {
                element.className = attributes[key];
            } else if (key === 'innerHTML') {
                element.innerHTML = attributes[key];
            } else if (key === 'textContent') {
                element.textContent = attributes[key];
            } else {
                element.setAttribute(key, attributes[key]);
            }
        });

        // Set content
        if (content) {
            if (typeof content === 'string') {
                element.innerHTML = content;
            } else if (content instanceof Element) {
                element.appendChild(content);
            }
        }

        return element;
    }

    /**
     * Query selector with error handling
     * @param {string} selector - CSS selector
     * @param {Element} parent - Parent element (optional)
     * @returns {Element|null} Found element or null
     */
    static querySelector(selector, parent = document) {
        try {
            return parent.querySelector(selector);
        } catch (error) {
            console.error('Invalid selector:', selector, error);
            return null;
        }
    }

    /**
     * Query all selectors with error handling
     * @param {string} selector - CSS selector
     * @param {Element} parent - Parent element (optional)
     * @returns {NodeList|Array} Found elements or empty array
     */
    static querySelectorAll(selector, parent = document) {
        try {
            return parent.querySelectorAll(selector);
        } catch (error) {
            console.error('Invalid selector:', selector, error);
            return [];
        }
    }

    /**
     * Add event listener with cleanup tracking
     * @param {Element} element - Target element
     * @param {string} event - Event name
     * @param {Function} handler - Event handler
     * @param {Object} options - Event options
     * @returns {Function} Cleanup function
     */
    static addEventListener(element, event, handler, options = {}) {
        if (!element || typeof handler !== 'function') {
            console.error('Invalid element or handler for event listener');
            return () => {};
        }

        element.addEventListener(event, handler, options);

        // Return cleanup function
        return () => {
            element.removeEventListener(event, handler, options);
        };
    }

    /**
     * Toggle class on element
     * @param {Element} element - Target element
     * @param {string} className - Class name
     * @param {boolean} force - Force add/remove
     */
    static toggleClass(element, className, force) {
        if (!element || !className) return;

        if (force !== undefined) {
            element.classList.toggle(className, force);
        } else {
            element.classList.toggle(className);
        }
    }

    /**
     * Smooth scroll to element
     * @param {Element} element - Target element
     * @param {Object} options - Scroll options
     */
    static scrollToElement(element, options = { behavior: 'smooth', block: 'end' }) {
        if (element && element.scrollIntoView) {
            element.scrollIntoView(options);
        }
    }

    /**
     * Scroll container to bottom
     * @param {Element} container - Container element
     * @param {boolean} smooth - Use smooth scrolling
     */
    static scrollToBottom(container, smooth = true) {
        if (!container) return;

        if (smooth && container.scrollTo) {
            container.scrollTo({
                top: container.scrollHeight,
                behavior: 'smooth'
            });
        } else {
            container.scrollTop = container.scrollHeight;
        }
    }

    /**
     * Get element dimensions and position
     * @param {Element} element - Target element
     * @returns {Object} Element metrics
     */
    static getElementMetrics(element) {
        if (!element) return null;

        const rect = element.getBoundingClientRect();
        const computedStyle = window.getComputedStyle(element);

        return {
            width: rect.width,
            height: rect.height,
            top: rect.top,
            left: rect.left,
            right: rect.right,
            bottom: rect.bottom,
            marginTop: parseFloat(computedStyle.marginTop),
            marginBottom: parseFloat(computedStyle.marginBottom),
            marginLeft: parseFloat(computedStyle.marginLeft),
            marginRight: parseFloat(computedStyle.marginRight)
        };
    }

    /**
     * Check if element is in viewport
     * @param {Element} element - Target element
     * @param {number} threshold - Visibility threshold (0-1)
     * @returns {boolean} True if element is visible
     */
    static isInViewport(element, threshold = 0) {
        if (!element) return false;

        const rect = element.getBoundingClientRect();
        const windowHeight = window.innerHeight || document.documentElement.clientHeight;
        const windowWidth = window.innerWidth || document.documentElement.clientWidth;

        const verticalVisible = (rect.top + rect.height * threshold) <= windowHeight &&
                               (rect.bottom - rect.height * threshold) >= 0;
        const horizontalVisible = (rect.left + rect.width * threshold) <= windowWidth &&
                                 (rect.right - rect.width * threshold) >= 0;

        return verticalVisible && horizontalVisible;
    }

    /**
     * Debounce function calls
     * @param {Function} func - Function to debounce
     * @param {number} wait - Wait time in milliseconds
     * @param {boolean} immediate - Execute immediately
     * @returns {Function} Debounced function
     */
    static debounce(func, wait, immediate = false) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                timeout = null;
                if (!immediate) func(...args);
            };
            const callNow = immediate && !timeout;
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
            if (callNow) func(...args);
        };
    }

    /**
     * Throttle function calls
     * @param {Function} func - Function to throttle
     * @param {number} limit - Time limit in milliseconds
     * @returns {Function} Throttled function
     */
    static throttle(func, limit) {
        let inThrottle;
        return function executedFunction(...args) {
            if (!inThrottle) {
                func.apply(this, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }

    /**
     * Wait for element to exist
     * @param {string} selector - CSS selector
     * @param {number} timeout - Timeout in milliseconds
     * @returns {Promise<Element>} Promise that resolves with element
     */
    static waitForElement(selector, timeout = 5000) {
        return new Promise((resolve, reject) => {
            const element = document.querySelector(selector);
            if (element) {
                resolve(element);
                return;
            }

            const observer = new MutationObserver(() => {
                const element = document.querySelector(selector);
                if (element) {
                    observer.disconnect();
                    resolve(element);
                }
            });

            observer.observe(document.body, {
                childList: true,
                subtree: true
            });

            setTimeout(() => {
                observer.disconnect();
                reject(new Error(`Element ${selector} not found within ${timeout}ms`));
            }, timeout);
        });
    }

    /**
     * Simple animation helper
     * @param {Element} element - Target element
     * @param {Object} properties - CSS properties to animate
     * @param {number} duration - Animation duration in milliseconds
     * @returns {Promise} Promise that resolves when animation completes
     */
    static animate(element, properties, duration = 300) {
        return new Promise((resolve) => {
            if (!element) {
                resolve();
                return;
            }

            const startTime = performance.now();
            const startValues = {};

            // Get starting values
            Object.keys(properties).forEach(prop => {
                const computedStyle = window.getComputedStyle(element);
                startValues[prop] = parseFloat(computedStyle[prop]) || 0;
            });

            function animateStep(currentTime) {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);

                // Apply easing (ease-out)
                const easeOut = 1 - Math.pow(1 - progress, 3);

                Object.keys(properties).forEach(prop => {
                    const startValue = startValues[prop];
                    const endValue = properties[prop];
                    const currentValue = startValue + (endValue - startValue) * easeOut;

                    element.style[prop] = `${currentValue}px`;
                });

                if (progress < 1) {
                    requestAnimationFrame(animateStep);
                } else {
                    resolve();
                }
            }

            requestAnimationFrame(animateStep);
        });
    }
}