import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TechBadge } from '../../../shared/components/tech-badge/tech-badge';
import { RevealDirective } from '../../../shared/directives/reveal.directive';
import { ButtonComponent } from '../../../shared/components/button/button';
import { TranslatePipe } from '../../../shared/pipes/translate.pipe';
import { SeoService } from '../../../core/services/seo.service';
import { I18nService } from '../../../core/services/i18n.service';
import { PROJECTS } from '../../../core/constants/site-data';
import { Project } from '../../../core/models/portfolio.model';

@Component({
  selector: 'app-project-detail',
  standalone: true,
  imports: [RouterLink, TechBadge, RevealDirective, ButtonComponent, TranslatePipe],
  templateUrl: './project-detail.html',
  styleUrl: './project-detail.scss',
})
export class ProjectDetail implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly seo = inject(SeoService);
  protected readonly i18n = inject(I18nService);

  protected readonly project = signal<Project | null>(null);

  ngOnInit(): void {
    const slug = this.route.snapshot.paramMap.get('slug');
    const found = PROJECTS.find((p) => p.slug === slug) ?? null;
    this.project.set(found);

    if (found) {
      this.seo.setTitle(`${found.name} — Shubham Aher | Software Engineer`);
    }
  }
}
