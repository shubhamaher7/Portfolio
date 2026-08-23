import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SectionHeading } from '../../shared/components/section-heading/section-heading';
import { TechBadge } from '../../shared/components/tech-badge/tech-badge';
import { RevealDirective } from '../../shared/directives/reveal.directive';
import { ButtonComponent } from '../../shared/components/button/button';
import { TranslatePipe } from '../../shared/pipes/translate.pipe';
import { SeoService } from '../../core/services/seo.service';
import { I18nService } from '../../core/services/i18n.service';
import { PROJECTS, PAGE_META } from '../../core/constants/site-data';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [RouterLink, SectionHeading, TechBadge, RevealDirective, ButtonComponent, TranslatePipe],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class Projects implements OnInit {
  private readonly seo = inject(SeoService);
  protected readonly i18n = inject(I18nService);
  protected readonly projects = PROJECTS;

  ngOnInit(): void {
    this.seo.updatePageMeta(PAGE_META.projects);
  }
}
