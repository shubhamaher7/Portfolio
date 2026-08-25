import { Component, inject, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { SectionHeading } from '../../shared/components/section-heading/section-heading';
import { RevealDirective } from '../../shared/directives/reveal.directive';
import { ButtonComponent } from '../../shared/components/button/button';
import { TranslatePipe } from '../../shared/pipes/translate.pipe';
import { SeoService } from '../../core/services/seo.service';
import { I18nService } from '../../core/services/i18n.service';
import { PAGE_META, EDUCATION, CERTIFICATIONS, LANGUAGES } from '../../core/constants/site-data';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [SectionHeading, RevealDirective, ButtonComponent, TranslatePipe],
  templateUrl: './about.html',
  styleUrl: './about.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class About implements OnInit {
  private readonly seo = inject(SeoService);
  protected readonly i18n = inject(I18nService);
  protected readonly educationList = EDUCATION;
  protected readonly certificationsList = CERTIFICATIONS;
  protected readonly languagesList = LANGUAGES;

  ngOnInit(): void {
    this.seo.updatePageMeta(PAGE_META.about);
  }
}
