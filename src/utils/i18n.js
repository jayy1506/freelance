import en from '../../content/i18n/en.json';
import hi from '../../content/i18n/hi.json';
import mr from '../../content/i18n/mr.json';

const translations = { en, hi, mr };

export class I18nManager {
  constructor() {
    this.currentLang = localStorage.getItem('gdpf_lang') || 'en';
    if (!translations[this.currentLang]) this.currentLang = 'en';

    this.listeners = [];
  }

  get(keyPath) {
    const keys = keyPath.split('.');
    let val = translations[this.currentLang];
    for (const k of keys) {
      if (val && val[k] !== undefined) {
        val = val[k];
      } else {
        // Fallback to English
        let fallback = translations['en'];
        for (const fk of keys) {
          if (fallback && fallback[fk] !== undefined) fallback = fallback[fk];
          else return keyPath;
        }
        return fallback;
      }
    }
    return val;
  }

  setLanguage(lang) {
    if (!translations[lang]) return;
    this.currentLang = lang;
    localStorage.setItem('gdpf_lang', lang);
    document.documentElement.lang = lang;

    if (lang === 'hi' || lang === 'mr') {
      document.body.classList.add('devanagari-active');
    } else {
      document.body.classList.remove('devanagari-active');
    }

    this.updateDOM();
    this.listeners.forEach(cb => cb(lang));
  }

  onLanguageChange(callback) {
    this.listeners.push(callback);
  }

  updateDOM() {
    // 1. Text elements
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      const text = this.get(key);
      if (text) {
        el.textContent = text;
      }
    });

    // 2. Attributes (e.g. placeholder, aria-label)
    document.querySelectorAll('[data-i18n-attr]').forEach(el => {
      const attrRule = el.getAttribute('data-i18n-attr'); // e.g. "placeholder:contact.coupleNamesPlaceholder"
      const [attrName, key] = attrRule.split(':');
      const text = this.get(key);
      if (text && attrName) {
        el.setAttribute(attrName, text);
      }
    });
  }

  init() {
    this.setLanguage(this.currentLang);
  }
}

export const i18n = new I18nManager();
