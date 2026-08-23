import { Component, inject } from '@angular/core';
import { ScrollService } from '../../../core/services/scroll.service';

/**
 * Thin accent-colored progress bar at the top of the viewport.
 */
@Component({
  selector: 'app-scroll-progress',
  standalone: true,
  template: `
    <div
      class="scroll-progress"
      role="progressbar"
      [attr.aria-valuenow]="scrollService.scrollProgress()"
      aria-valuemin="0"
      aria-valuemax="100"
      aria-label="Page scroll progress"
    >
      <div
        class="scroll-progress__bar"
        [style.width.%]="scrollService.scrollProgress()"
      ></div>
    </div>
  `,
  styleUrl: './scroll-progress.scss',
})
export class ScrollProgress {
  protected readonly scrollService = inject(ScrollService);
}
