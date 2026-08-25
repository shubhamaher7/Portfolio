import { Component, inject, signal, computed, HostListener, ElementRef, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ThemeService } from '../../core/services/theme.service';
import { ScrollService } from '../../core/services/scroll.service';
import { I18nService, SupportedLanguage } from '../../core/services/i18n.service';
import { TranslatePipe } from '../../shared/pipes/translate.pipe';
import { SITE_CONFIG } from '../../core/constants/site-data';

/**
 * Premium sticky navigation bar with compact language dropdown selector,
 * theme toggle, scroll blur effect, and mobile drawer.
 */
@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, TranslatePipe],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Navbar {
  private readonly elementRef = inject(ElementRef);
  protected readonly themeService = inject(ThemeService);
  protected readonly scrollService = inject(ScrollService);
  protected readonly i18n = inject(I18nService);
  protected readonly config = SITE_CONFIG;

  protected readonly mobileMenuOpen = signal(false);
  protected readonly langDropdownOpen = signal(false);

  /** Current active language option with flag and label */
  protected readonly currentLanguageOption = computed(() => {
    const currentCode = this.i18n.lang();
    return this.i18n.languages.find((l) => l.code === currentCode) ?? this.i18n.languages[0];
  });

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    if (!this.elementRef.nativeElement.contains(event.target)) {
      this.langDropdownOpen.set(false);
    }
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.langDropdownOpen.set(false);
    this.closeMobileMenu();
  }

  toggleLangDropdown(event?: Event): void {
    event?.stopPropagation();
    this.langDropdownOpen.update((open) => !open);
  }

  selectLanguage(lang: SupportedLanguage): void {
    this.i18n.setLanguage(lang);
    this.langDropdownOpen.set(false);
  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen.update((open) => !open);
    if (typeof document !== 'undefined') {
      if (this.mobileMenuOpen()) {
        const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
        document.body.style.overflow = 'hidden';
        document.body.style.paddingRight = `${scrollbarWidth}px`;
      } else {
        document.body.style.overflow = '';
        document.body.style.paddingRight = '';
      }
    }
  }

  closeMobileMenu(): void {
    this.mobileMenuOpen.set(false);
    if (typeof document !== 'undefined') {
      document.body.style.overflow = '';
      document.body.style.paddingRight = '';
    }
  }
}
