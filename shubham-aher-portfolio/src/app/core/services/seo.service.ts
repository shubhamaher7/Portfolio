import { Injectable, inject } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';
import { PageMeta } from '../models';

/**
 * Manages dynamic page titles and meta descriptions for SEO.
 */
@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);

  /**
   * Update page title and meta description.
   */
  updatePageMeta(pageMeta: PageMeta): void {
    this.title.setTitle(pageMeta.title);
    this.meta.updateTag({ name: 'description', content: pageMeta.description });
    this.meta.updateTag({ property: 'og:title', content: pageMeta.title });
    this.meta.updateTag({ property: 'og:description', content: pageMeta.description });
  }

  /**
   * Update just the page title.
   */
  setTitle(pageTitle: string): void {
    this.title.setTitle(pageTitle);
    this.meta.updateTag({ property: 'og:title', content: pageTitle });
  }
}
