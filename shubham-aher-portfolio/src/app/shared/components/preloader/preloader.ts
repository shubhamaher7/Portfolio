import { Component, OnInit, signal, OnDestroy, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-preloader',
  standalone: true,
  templateUrl: './preloader.html',
  styleUrl: './preloader.scss',
})
export class PreloaderComponent implements OnInit, OnDestroy {
  private readonly platformId = inject(PLATFORM_ID);

  readonly progress = signal(0);
  readonly statusText = signal('INITIALIZING ARCHITECTURE...');
  readonly isExiting = signal(false);
  readonly isFinished = signal(false);

  private intervalId: ReturnType<typeof setInterval> | null = null;

  ngOnInit(): void {
    if (!isPlatformBrowser(this.platformId)) {
      this.isFinished.set(true);
      return;
    }

    let current = 0;
    this.intervalId = setInterval(() => {
      // Accelerate towards the end for a snappy, satisfying finish
      const increment = current < 30 ? 3 : current < 70 ? 4 : current < 90 ? 5 : 8;
      current = Math.min(100, current + increment);
      this.progress.set(current);

      if (current < 35) {
        this.statusText.set('INITIALIZING ARCHITECTURE...');
      } else if (current < 75) {
        this.statusText.set('LOADING CORE MODULES...');
      } else if (current < 100) {
        this.statusText.set('CONFIGURING LIVE MESH...');
      } else {
        this.statusText.set('WELCOME TO PORTFOLIO');
        if (this.intervalId) {
          clearInterval(this.intervalId);
          this.intervalId = null;
        }

        // Trigger smooth fade & scale exit
        setTimeout(() => {
          this.isExiting.set(true);
          setTimeout(() => {
            this.isFinished.set(true);
          }, 600);
        }, 350);
      }
    }, 28);
  }

  ngOnDestroy(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }
}
