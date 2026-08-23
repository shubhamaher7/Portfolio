import { Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { SectionHeading } from '../../shared/components/section-heading/section-heading';
import { ButtonComponent } from '../../shared/components/button/button';
import { RevealDirective } from '../../shared/directives/reveal.directive';
import { TranslatePipe } from '../../shared/pipes/translate.pipe';
import { SeoService } from '../../core/services/seo.service';
import { I18nService } from '../../core/services/i18n.service';
import { SITE_CONFIG, PAGE_META } from '../../core/constants/site-data';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [ReactiveFormsModule, SectionHeading, ButtonComponent, RevealDirective, TranslatePipe],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly seo = inject(SeoService);
  protected readonly i18n = inject(I18nService);
  protected readonly config = SITE_CONFIG;

  protected readonly submitted = signal(false);
  protected readonly submitting = signal(false);
  protected readonly copiedEmail = signal(false);
  protected readonly errorMessage = signal<string | null>(null);

  protected readonly contactForm: FormGroup = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    subject: ['', [Validators.required, Validators.minLength(3)]],
    message: ['', [Validators.required, Validators.minLength(10)]],
  });

  ngOnInit(): void {
    this.seo.updatePageMeta(PAGE_META.contact);
  }

  copyEmail(): void {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(this.config.email);
      this.copiedEmail.set(true);
      setTimeout(() => this.copiedEmail.set(false), 2500);
    }
  }

  async onSubmit(): Promise<void> {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }

    this.submitting.set(true);
    this.errorMessage.set(null);

    const formValues = this.contactForm.value;
    const endpoint =
      this.config.contactEndpoint || `https://formsubmit.co/ajax/${this.config.email}`;

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formValues.name,
          email: formValues.email,
          _subject: `Portfolio Inquiry: ${formValues.subject} (from ${formValues.name})`,
          message: formValues.message,
          _template: 'table',
          _captcha: 'false',
        }),
      });

      if (response.ok) {
        this.submitted.set(true);
        this.contactForm.reset();
      } else {
        // If HTTP endpoint returns error, trigger fallback mail client
        this.openMailtoFallback(formValues);
        this.submitted.set(true);
      }
    } catch {
      // In case of network error, CORS block, or adblocker, fallback gracefully to mail client
      this.openMailtoFallback(formValues);
      this.submitted.set(true);
    } finally {
      this.submitting.set(false);
    }
  }

  sendDirectEmail(): void {
    const formValues = this.contactForm.value;
    this.openMailtoFallback(formValues);
  }

  private openMailtoFallback(formValues: { name?: string; email?: string; subject?: string; message?: string }): void {
    if (typeof window !== 'undefined') {
      const subject = encodeURIComponent(
        formValues.subject
          ? `Portfolio Inquiry: ${formValues.subject}`
          : 'Portfolio Inquiry'
      );
      const body = encodeURIComponent(
        `Name: ${formValues.name || 'Visitor'}\nEmail: ${formValues.email || ''}\n\nMessage:\n${formValues.message || ''}`
      );
      window.open(`mailto:${this.config.email}?subject=${subject}&body=${body}`, '_blank');
    }
  }

  resetForm(): void {
    this.submitted.set(false);
    this.errorMessage.set(null);
    this.contactForm.reset();
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.contactForm.get(fieldName);
    return field ? field.invalid && field.touched : false;
  }

  getFieldError(fieldName: string): string {
    const field = this.contactForm.get(fieldName);
    if (!field || !field.errors || !field.touched) return '';

    if (field.errors['required']) return `${this.capitalizeFirst(fieldName)} is required.`;
    if (field.errors['email']) return 'Please enter a valid email address.';
    if (field.errors['minlength']) {
      const minLen = field.errors['minlength'].requiredLength as number;
      return `${this.capitalizeFirst(fieldName)} must be at least ${minLen} characters.`;
    }
    return '';
  }

  private capitalizeFirst(str: string): string {
    return str.charAt(0).toUpperCase() + str.slice(1);
  }
}
