import { Pipe, PipeTransform, inject } from '@angular/core';
import { I18nService } from '../../core/services/i18n.service';

/**
 * Custom standalone TranslatePipe for declarative i18n in templates.
 *
 * Usage:
 *   <h1>{{ 'hero.headline' | translate }}</h1>
 *   <p>{{ 'about.stats.yearsLabel' | translate }}</p>
 *   <span>{{ 'welcome.user' | translate: { name: 'Shubham' } }}</span>
 */
@Pipe({
  name: 'translate',
  standalone: true,
  pure: false, // Impure so it automatically reacts to signal language changes
})
export class TranslatePipe implements PipeTransform {
  private readonly i18n = inject(I18nService);

  transform(key: string, params?: Record<string, string | number>): string {
    if (!key) return '';
    return this.i18n.translate(key, params);
  }
}
