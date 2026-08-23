import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './layout/navbar/navbar';
import { Footer } from './layout/footer/footer';
import { ScrollToTop } from './shared/components/scroll-to-top/scroll-to-top';
import { ScrollProgress } from './shared/components/scroll-progress/scroll-progress';
import { PreloaderComponent } from './shared/components/preloader/preloader';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Navbar, Footer, ScrollToTop, ScrollProgress, PreloaderComponent],
  template: `
    <app-preloader />
    <a class="skip-to-content" href="#main-content">Skip to content</a>
    <app-scroll-progress />
    <app-navbar />
    <main id="main-content" class="main-content">
      <router-outlet />
    </main>
    <app-footer />
    <app-scroll-to-top />
  `,
  styleUrl: './app.scss',
})
export class App {}
