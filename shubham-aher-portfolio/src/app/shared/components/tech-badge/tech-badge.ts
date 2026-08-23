import { Component, input } from '@angular/core';

/**
 * Technology badge/pill component.
 *
 * Usage:
 *   <app-tech-badge label="Angular" />
 */
@Component({
  selector: 'app-tech-badge',
  standalone: true,
  template: `
    <span class="tech-badge" [class.tech-badge--small]="small()">
      {{ label() }}
    </span>
  `,
  styleUrl: './tech-badge.scss',
})
export class TechBadge {
  readonly label = input.required<string>();
  readonly small = input(false);
}
