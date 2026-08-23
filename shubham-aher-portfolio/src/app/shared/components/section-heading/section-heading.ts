import { Component, input } from '@angular/core';

/**
 * Reusable section heading component.
 * Provides consistent styling for page section headers.
 *
 * Usage:
 *   <app-section-heading
 *     label="ABOUT"
 *     heading="Who I Am"
 *     subtext="A brief introduction"
 *   />
 */
@Component({
  selector: 'app-section-heading',
  standalone: true,
  template: `
    <div class="section-heading" [class.center]="centered()">
      @if (label()) {
        <span class="section-heading__label">{{ label() }}</span>
      }
      <h2 class="section-heading__title">{{ heading() }}</h2>
      @if (subtext()) {
        <p class="section-heading__subtext">{{ subtext() }}</p>
      }
    </div>
  `,
  styleUrl: './section-heading.scss',
})
export class SectionHeading {
  readonly label = input('');
  readonly heading = input.required<string>();
  readonly subtext = input('');
  readonly centered = input(false);
}
