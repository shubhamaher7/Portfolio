import { Component, inject, OnInit, OnDestroy, signal, effect } from '@angular/core';
import { ButtonComponent } from '../../shared/components/button/button';
import { TranslatePipe } from '../../shared/pipes/translate.pipe';
import { SeoService } from '../../core/services/seo.service';
import { I18nService } from '../../core/services/i18n.service';
import { SITE_CONFIG, PAGE_META } from '../../core/constants/site-data';

/**
 * Premium Hero section with dynamic typewriter role cycling,
 * executive bio, vision statement, and interactive tech tree.
 */
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [ButtonComponent, TranslatePipe],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home implements OnInit, OnDestroy {
  private readonly seo = inject(SeoService);
  protected readonly i18n = inject(I18nService);
  protected readonly config = SITE_CONFIG;

  /** Signal holding the current typewriter text */
  readonly typedRole = signal<string>('Software Engineer');

  private roleIndex = 0;
  private charIndex = 0;
  private isDeleting = false;
  private typingTimeoutId: any = null;

  constructor() {
    // Reset/restart typing animation whenever language changes
    effect(() => {
      // Trigger effect dependency on language
      this.i18n.lang();
      this.restartTypewriter();
    });
  }

  ngOnInit(): void {
    this.seo.updatePageMeta(PAGE_META.home);
    this.startTypewriter();
  }

  ngOnDestroy(): void {
    if (this.typingTimeoutId) {
      clearTimeout(this.typingTimeoutId);
    }
  }

  private getRoles(): string[] {
    const hero = this.i18n.currentTranslations()['hero'];
    const roles = hero ? hero['roles'] : null;
    if (Array.isArray(roles) && roles.length > 0) {
      return roles;
    }
    return ['Software Engineer', 'Frontend Developer', 'Backend Developer', 'Cloud & Full-Stack Engineer'];
  }

  private restartTypewriter(): void {
    if (this.typingTimeoutId) {
      clearTimeout(this.typingTimeoutId);
    }
    this.roleIndex = 0;
    this.charIndex = 0;
    this.isDeleting = false;
    this.startTypewriter();
  }

  private startTypewriter(): void {
    const roles = this.getRoles();
    const currentRole = roles[this.roleIndex % roles.length];

    if (this.isDeleting) {
      this.charIndex--;
      this.typedRole.set(currentRole.substring(0, this.charIndex));
    } else {
      this.charIndex++;
      this.typedRole.set(currentRole.substring(0, this.charIndex));
    }

    let delay = this.isDeleting ? 45 : 90;

    if (!this.isDeleting && this.charIndex === currentRole.length) {
      // Pause at full word
      delay = 2000;
      this.isDeleting = true;
    } else if (this.isDeleting && this.charIndex === 0) {
      // Word fully erased, move to next role
      this.isDeleting = false;
      this.roleIndex = (this.roleIndex + 1) % roles.length;
      delay = 400;
    }

    this.typingTimeoutId = setTimeout(() => this.startTypewriter(), delay);
  }
}
