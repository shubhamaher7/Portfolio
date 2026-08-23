import { Directive, ElementRef, inject, input, afterNextRender, OnDestroy } from '@angular/core';

/**
 * Directive that reveals elements when they enter the viewport.
 * Uses IntersectionObserver for performance.
 *
 * Usage:
 *   <div appReveal>...</div>
 *   <div appReveal [revealDelay]="200" revealClass="reveal-left">...</div>
 */
@Directive({
  selector: '[appReveal]',
  standalone: true,
})
export class RevealDirective implements OnDestroy {
  private readonly el = inject(ElementRef);
  private observer: IntersectionObserver | null = null;

  /** Delay before revealing (ms) */
  readonly revealDelay = input(0);

  /** CSS class for the reveal animation type */
  readonly revealClass = input('reveal');

  /** Threshold for triggering reveal (0-1) */
  readonly revealThreshold = input(0.1);

  constructor() {
    afterNextRender(() => {
      this.setupObserver();
    });
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }

  private setupObserver(): void {
    const element = this.el.nativeElement as HTMLElement;
    element.classList.add(this.revealClass());

    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const delay = this.revealDelay();
            if (delay > 0) {
              setTimeout(() => element.classList.add('revealed'), delay);
            } else {
              element.classList.add('revealed');
            }
            this.observer?.unobserve(element);
          }
        });
      },
      { threshold: this.revealThreshold() }
    );

    this.observer.observe(element);
  }
}
