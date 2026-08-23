import { Injectable, signal, effect, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Theme } from '../models';

/**
 * Manages dark/light/system theme switching.
 * Persists user preference in localStorage.
 * Applies theme via [data-theme] attribute on <html>.
 */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly isBrowser = isPlatformBrowser(this.platformId);
  private readonly storageKey = 'portfolio-theme';

  /** Current theme preference */
  readonly theme = signal<Theme>(this.getInitialTheme());

  /** Resolved theme (dark or light) after resolving 'system' */
  readonly resolvedTheme = signal<'dark' | 'light'>(this.resolveTheme(this.getInitialTheme()));

  constructor() {
    // Apply theme whenever it changes
    effect(() => {
      const theme = this.theme();
      const resolved = this.resolveTheme(theme);
      this.resolvedTheme.set(resolved);
      this.applyTheme(resolved);
      this.persistTheme(theme);
    });

    // Listen for system theme changes
    if (this.isBrowser) {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      mediaQuery.addEventListener('change', () => {
        if (this.theme() === 'system') {
          const resolved = this.resolveTheme('system');
          this.resolvedTheme.set(resolved);
          this.applyTheme(resolved);
        }
      });
    }
  }

  /** Toggle between dark and light */
  toggle(): void {
    const current = this.resolvedTheme();
    this.theme.set(current === 'dark' ? 'light' : 'dark');
  }

  /** Set specific theme */
  setTheme(theme: Theme): void {
    this.theme.set(theme);
  }

  private getInitialTheme(): Theme {
    if (!this.isBrowser) return 'dark';

    const stored = localStorage.getItem(this.storageKey) as Theme | null;
    if (stored && ['dark', 'light', 'system'].includes(stored)) {
      return stored;
    }
    return 'dark'; // Default to dark
  }

  private resolveTheme(theme: Theme): 'dark' | 'light' {
    if (theme === 'system' && this.isBrowser) {
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    return theme === 'light' ? 'light' : 'dark';
  }

  private applyTheme(resolved: 'dark' | 'light'): void {
    if (!this.isBrowser) return;

    const html = document.documentElement;
    // Add transition class for smooth theme change
    html.classList.add('theme-transition');
    html.setAttribute('data-theme', resolved);

    // Remove transition class after animation completes
    setTimeout(() => html.classList.remove('theme-transition'), 350);
  }

  private persistTheme(theme: Theme): void {
    if (!this.isBrowser) return;
    localStorage.setItem(this.storageKey, theme);
  }
}
