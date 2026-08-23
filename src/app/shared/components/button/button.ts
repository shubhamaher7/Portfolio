import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgTemplateOutlet } from '@angular/common';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'outline';

/**
 * Premium button component with arrow animation and SPA routing support.
 * Uses NgTemplateOutlet to guarantee reliable projection across all conditional branches.
 */
@Component({
  selector: 'app-button',
  standalone: true,
  imports: [RouterLink, NgTemplateOutlet],
  template: `
    <ng-template #btnInner>
      <span class="btn__text">
        @if (label()) {
          {{ label() }}
        } @else {
          <ng-content />
        }
      </span>
      @if (showArrow()) {
        <span class="btn__arrow" aria-hidden="true">→</span>
      }
    </ng-template>

    @if (routerLink()) {
      <a
        class="btn"
        [class]="'btn btn--' + variant() + (size() ? ' btn--' + size() : '')"
        [routerLink]="routerLink()"
        [attr.aria-label]="ariaLabel() || label() || null"
      >
        <ng-container *ngTemplateOutlet="btnInner" />
      </a>
    } @else if (href()) {
      <a
        class="btn"
        [class]="'btn btn--' + variant() + (size() ? ' btn--' + size() : '')"
        [href]="href()"
        [target]="isExternal() ? '_blank' : null"
        [rel]="isExternal() ? 'noopener noreferrer' : null"
        [attr.aria-label]="ariaLabel() || label() || null"
        [attr.download]="download() || null"
      >
        <ng-container *ngTemplateOutlet="btnInner" />
      </a>
    } @else {
      <button
        class="btn"
        [class]="'btn btn--' + variant() + (size() ? ' btn--' + size() : '')"
        [type]="type()"
        [disabled]="disabled()"
        [attr.aria-label]="ariaLabel() || label() || null"
      >
        <ng-container *ngTemplateOutlet="btnInner" />
      </button>
    }
  `,
  styleUrl: './button.scss',
})
export class ButtonComponent {
  readonly label = input<string>('');
  readonly variant = input<ButtonVariant>('primary');
  readonly size = input<'sm' | 'md' | 'lg'>('md');
  readonly routerLink = input<string | any[]>('');
  readonly href = input('');
  readonly isExternal = input(false);
  readonly showArrow = input(false);
  readonly disabled = input(false);
  readonly type = input<'button' | 'submit'>('button');
  readonly ariaLabel = input('');
  readonly download = input('');
}
