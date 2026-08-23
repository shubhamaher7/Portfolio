import { Component, inject } from '@angular/core';
import { ScrollService } from '../../../core/services/scroll.service';

/**
 * Scroll-to-top floating button.
 * Appears after scrolling down past a threshold.
 */
@Component({
  selector: 'app-scroll-to-top',
  standalone: true,
  template: `
    <button
      class="scroll-to-top"
      [class.visible]="scrollService.isScrolled()"
      (click)="scrollService.scrollToTop()"
      aria-label="Scroll to top"
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <polyline points="18 15 12 9 6 15" />
      </svg>
    </button>
  `,
  styleUrl: './scroll-to-top.scss',
})
export class ScrollToTop {
  protected readonly scrollService = inject(ScrollService);
}
