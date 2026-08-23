import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '../../shared/pipes/translate.pipe';
import { I18nService } from '../../core/services/i18n.service';
import { SITE_CONFIG } from '../../core/constants/site-data';

/**
 * Minimal, high-precision footer with localized copy and social links.
 */
@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink, TranslatePipe],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer {
  protected readonly i18n = inject(I18nService);
  protected readonly config = SITE_CONFIG;
  protected readonly currentYear = new Date().getFullYear();
}
