import { Component, inject, OnInit, signal, computed } from '@angular/core';
import { SectionHeading } from '../../shared/components/section-heading/section-heading';
import { SkillCard } from '../../shared/components/skill-card/skill-card';
import { RevealDirective } from '../../shared/directives/reveal.directive';
import { TranslatePipe } from '../../shared/pipes/translate.pipe';
import { SeoService } from '../../core/services/seo.service';
import { I18nService } from '../../core/services/i18n.service';
import { SKILL_CATEGORIES, PAGE_META } from '../../core/constants/site-data';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [SectionHeading, SkillCard, RevealDirective, TranslatePipe],
  templateUrl: './skills.html',
  styleUrl: './skills.scss',
})
export class Skills implements OnInit {
  private readonly seo = inject(SeoService);
  protected readonly i18n = inject(I18nService);
  protected readonly categories = SKILL_CATEGORIES;

  protected readonly selectedCategory = signal<string>('all');

  protected readonly filteredCategories = computed(() => {
    const selected = this.selectedCategory();
    if (selected === 'all') {
      return this.categories;
    }
    return this.categories.filter((cat) => cat.name.toLowerCase() === selected.toLowerCase());
  });

  ngOnInit(): void {
    this.seo.updatePageMeta(PAGE_META.skills);
  }

  selectCategory(categoryName: string): void {
    this.selectedCategory.set(categoryName);
  }
}
