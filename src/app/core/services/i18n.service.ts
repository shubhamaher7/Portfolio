import { Injectable, signal, computed, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

export type SupportedLanguage = 'en' | 'hi' | 'de' | 'es';

export interface LanguageOption {
  readonly code: SupportedLanguage;
  readonly label: string;
  readonly flag: string;
}

export const SUPPORTED_LANGUAGES: readonly LanguageOption[] = [
  { code: 'en', label: 'English', flag: '🇺🇸' },
  { code: 'hi', label: 'हिन्दी', flag: '🇮🇳' },
  { code: 'de', label: 'Deutsch', flag: '🇩🇪' },
  { code: 'es', label: 'Español', flag: '🇪🇸' },
];

@Injectable({ providedIn: 'root' })
export class I18nService {
  private readonly http = inject(HttpClient);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly isBrowser = isPlatformBrowser(this.platformId);
  private readonly storageKey = 'portfolio-lang';

  /** Current active language code */
  readonly lang = signal<SupportedLanguage>(this.getInitialLanguage());

  /** Loaded translations dictionary cache */
  private readonly translationsCache = new Map<SupportedLanguage, Record<string, any>>();

  /** Reactive signal holding the currently active translation dictionary */
  readonly currentTranslations = signal<Record<string, any>>({});

  /** Helper computed dictionary for direct dot access where helpful */
  readonly t = computed(() => this.currentTranslations());

  /** Available language options list */
  readonly languages = SUPPORTED_LANGUAGES;

  constructor() {
    // Load initial language translations immediately
    this.loadLanguage(this.lang());
  }

  /**
   * Change current language, update localStorage, document lang attribute, and reload dictionary
   */
  async setLanguage(lang: SupportedLanguage): Promise<void> {
    this.lang.set(lang);
    if (this.isBrowser) {
      localStorage.setItem(this.storageKey, lang);
      document.documentElement.lang = lang;
    }
    await this.loadLanguage(lang);
  }

  /**
   * Load translation JSON from assets/i18n/{lang}.json
   */
  async loadLanguage(lang: SupportedLanguage): Promise<void> {
    if (this.translationsCache.has(lang)) {
      this.currentTranslations.set(this.translationsCache.get(lang)!);
      return;
    }

    try {
      const data = await firstValueFrom(
        this.http.get<Record<string, any>>(`assets/i18n/${lang}.json`)
      );
      this.translationsCache.set(lang, data);
      this.currentTranslations.set(data);
    } catch (err) {
      console.warn(`[I18nService] Could not load assets/i18n/${lang}.json, falling back to en`, err);
      if (lang !== 'en') {
        await this.loadLanguage('en');
      }
    }
  }

  /**
   * Get translated string by dot-notated key: e.g. 'hero.headline'
   */
  translate(key: string, params?: Record<string, string | number>): string {
    if (!key) return '';

    const dict = this.currentTranslations();
    const keys = key.split('.');
    let result: any = dict;

    for (const k of keys) {
      if (result && typeof result === 'object' && k in result) {
        result = result[k];
      } else {
        return key; // Fallback to key itself if not found
      }
    }

    if (typeof result !== 'string') {
      return key;
    }

    // Replace {param} interpolation if provided
    if (params) {
      Object.entries(params).forEach(([paramKey, paramVal]) => {
        result = result.replace(new RegExp(`{${paramKey}}`, 'g'), String(paramVal));
      });
    }

    return result;
  }

  private getInitialLanguage(): SupportedLanguage {
    if (!this.isBrowser) return 'en';
    const stored = localStorage.getItem(this.storageKey) as SupportedLanguage | null;
    if (stored && ['en', 'hi', 'de', 'es'].includes(stored)) {
      return stored;
    }
    // Check browser languages
    const browserLang = (navigator.language || '').slice(0, 2).toLowerCase();
    if (['en', 'hi', 'de', 'es'].includes(browserLang)) {
      return browserLang as SupportedLanguage;
    }
    return 'en';
  }
}
