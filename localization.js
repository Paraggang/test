// ============================================
// LEVEL DEVIL - LOCALIZATION SYSTEM
// Multi-language support
// ============================================

class Localization {
    constructor() {
        this.currentLang = 'en';
        this.strings = {};
        this.fallbackLang = 'en';
        this.availableLanguages = [
            { code: 'en', name: 'English', flag: '🇺🇸' },
            { code: 'es', name: 'Español', flag: '🇪🇸' },
            { code: 'fr', name: 'Français', flag: '🇫🇷' },
            { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
            { code: 'ja', name: '日本語', flag: '🇯🇵' },
            { code: 'zh', name: '中文', flag: '🇨🇳' },
            { code: 'ko', name: '한국어', flag: '🇰🇷' },
            { code: 'pt', name: 'Português', flag: '🇧🇷' },
            { code: 'ru', name: 'Русский', flag: '🇷🇺' },
            { code: 'hi', name: 'हिंदी', flag: '🇮🇳' }
        ];
    }

    async init() {
        // Load saved language preference
        const saved = localStorage.getItem('levelDevil_language');
        if (saved) {
            this.currentLang = saved;
        } else {
            // Detect browser language
            const browserLang = navigator.language.split('-')[0];
            if (this.availableLanguages.some(l => l.code === browserLang)) {
                this.currentLang = browserLang;
            }
        }

        await this.loadLanguage(this.currentLang);
    }

    async loadLanguage(langCode) {
        try {
            const response = await fetch(`localization/${langCode}.json`);
            if (response.ok) {
                this.strings = await response.json();
                this.currentLang = langCode;
                localStorage.setItem('levelDevil_language', langCode);
                this.applyToDOM();
                return true;
            }
        } catch (e) {
            console.warn(`Failed to load language: ${langCode}`);
        }

        // Fallback to English
        if (langCode !== this.fallbackLang) {
            return this.loadLanguage(this.fallbackLang);
        }

        return false;
    }

    // Get a string by path (e.g., 'menu.play')
    get(path, replacements = {}) {
        const keys = path.split('.');
        let value = this.strings;

        for (const key of keys) {
            if (value && typeof value === 'object' && key in value) {
                value = value[key];
            } else {
                console.warn(`Missing translation: ${path}`);
                return path; // Return path as fallback
            }
        }

        // Handle string replacements like {name}
        if (typeof value === 'string') {
            for (const [placeholder, replacement] of Object.entries(replacements)) {
                value = value.replace(`{${placeholder}}`, replacement);
            }
        }

        return value;
    }

    // Get random death message
    getRandomDeathMessage() {
        const messages = this.get('death.messages');
        if (Array.isArray(messages)) {
            return messages[Math.floor(Math.random() * messages.length)];
        }
        return 'YOU DIED!';
    }

    // Apply translations to all DOM elements with data-i18n attribute
    applyToDOM() {
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const path = el.dataset.i18n;
            const translation = this.get(path);
            if (translation) {
                if (el.tagName === 'INPUT' && el.type === 'text') {
                    el.placeholder = translation;
                } else {
                    el.textContent = translation;
                }
            }
        });

        // Apply to data-i18n-title for tooltips
        document.querySelectorAll('[data-i18n-title]').forEach(el => {
            const path = el.dataset.i18nTitle;
            const translation = this.get(path);
            if (translation) {
                el.title = translation;
            }
        });
    }

    // Get current language info
    getCurrentLanguage() {
        return this.availableLanguages.find(l => l.code === this.currentLang);
    }

    // Switch language
    async setLanguage(langCode) {
        return this.loadLanguage(langCode);
    }
}

// Export globally
window.Localization = Localization;
