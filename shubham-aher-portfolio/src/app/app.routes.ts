import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home/home').then((m) => m.Home),
    data: { animation: 'home' },
  },
  {
    path: 'about',
    loadComponent: () => import('./features/about/about').then((m) => m.About),
    data: { animation: 'about' },
  },
  {
    path: 'experience',
    loadComponent: () => import('./features/experience/experience').then((m) => m.Experience),
    data: { animation: 'experience' },
  },
  {
    path: 'projects',
    loadComponent: () => import('./features/projects/projects').then((m) => m.Projects),
    data: { animation: 'projects' },
  },
  {
    path: 'projects/:slug',
    loadComponent: () =>
      import('./features/projects/project-detail/project-detail').then((m) => m.ProjectDetail),
    data: { animation: 'projectDetail' },
  },
  {
    path: 'skills',
    loadComponent: () => import('./features/skills/skills').then((m) => m.Skills),
    data: { animation: 'skills' },
  },
  {
    path: 'contact',
    loadComponent: () => import('./features/contact/contact').then((m) => m.Contact),
    data: { animation: 'contact' },
  },
  {
    path: '**',
    redirectTo: '',
  },
];
