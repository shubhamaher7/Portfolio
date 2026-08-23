import { Injectable, PLATFORM_ID, inject, signal, NgZone } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

/**
 * Provides scroll-related utilities:
 * - Scroll position tracking
 * - Smooth scroll-to-top
 * - Scroll progress calculation
 */
@Injectable({ providedIn: 'root' })
export class ScrollService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly isBrowser = isPlatformBrowser(this.platformId);
  private readonly ngZone = inject(NgZone);

  /** Current scroll position in pixels */
  readonly scrollY = signal(0);

  /** Whether the page has scrolled past the navbar threshold */
  readonly isScrolled = signal(false);

  /** Scroll progress as a percentage (0-100) */
  readonly scrollProgress = signal(0);

  constructor() {
    if (this.isBrowser) {
      this.ngZone.runOutsideAngular(() => {
        window.addEventListener('scroll', () => this.onScroll(), { passive: true });
      });
    }
  }

  /** Scroll to top with smooth animation */
  scrollToTop(): void {
    if (!this.isBrowser) return;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /** Scroll to an element by ID */
  scrollToElement(elementId: string): void {
    if (!this.isBrowser) return;
    const element = document.getElementById(elementId);
    if (element) {
      const navHeight = 72; // var(--nav-height)
      const top = element.getBoundingClientRect().top + window.scrollY - navHeight;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  }

  private onScroll(): void {
    const y = window.scrollY;
    const scrolled = y > 50;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min((y / docHeight) * 100, 100) : 0;

    // Only run change detection when values actually change
    this.ngZone.run(() => {
      this.scrollY.set(y);
      this.isScrolled.set(scrolled);
      this.scrollProgress.set(progress);
    });
  }
}
