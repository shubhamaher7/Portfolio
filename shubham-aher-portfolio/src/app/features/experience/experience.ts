import { Component, inject, OnInit, signal, HostListener } from '@angular/core';
import { SectionHeading } from '../../shared/components/section-heading/section-heading';
import { TechBadge } from '../../shared/components/tech-badge/tech-badge';
import { RevealDirective } from '../../shared/directives/reveal.directive';
import { TranslatePipe } from '../../shared/pipes/translate.pipe';
import { SeoService } from '../../core/services/seo.service';
import { I18nService } from '../../core/services/i18n.service';
import { EXPERIENCES, PAGE_META } from '../../core/constants/site-data';
import { Experience as ExperienceModel } from '../../core/models';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [SectionHeading, TechBadge, RevealDirective, TranslatePipe],
  templateUrl: './experience.html',
  styleUrl: './experience.scss',
})
export class Experience implements OnInit {
  private readonly seo = inject(SeoService);
  protected readonly i18n = inject(I18nService);
  protected readonly experiences = EXPERIENCES;

  /** Active experience for the Key Impact & Achievements modal */
  readonly activeModalExp = signal<ExperienceModel | null>(null);

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.closeModal();
  }

  ngOnInit(): void {
    this.seo.updatePageMeta(PAGE_META.experience);
  }

  openAchievementsModal(exp: ExperienceModel): void {
    this.activeModalExp.set(exp);
    if (typeof document !== 'undefined') {
      document.body.style.overflow = 'hidden';
    }
  }

  closeModal(): void {
    this.activeModalExp.set(null);
    if (typeof document !== 'undefined') {
      document.body.style.overflow = '';
    }
  }
}
