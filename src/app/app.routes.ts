import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./home/home.component').then(m => m.HomeComponent)
  },
  {
    path: 'components',
    loadComponent: () => import('./components-demo/components-demo.component').then(m => m.ComponentsDemoComponent)
  },
  {
    path: 'services',
    loadComponent: () => import('./services-demo/services-demo.component').then(m => m.ServicesDemoComponent)
  },
  {
    path: 'routing',
    loadComponent: () => import('./routing-demo/routing-demo.component').then(m => m.RoutingDemoComponent)
  },
  {
    path: 'forms',
    loadComponent: () => import('./forms-demo/forms-demo.component').then(m => m.FormsDemoComponent)
  },
  {
    path: 'http',
    loadComponent: () => import('./http-demo/http-demo.component').then(m => m.HttpDemoComponent)
  },
  {
    path: 'directives',
    loadComponent: () => import('./directives-demo/directives-demo.component').then(m => m.DirectivesDemoComponent)
  },
  {
    path: 'pipes',
    loadComponent: () => import('./pipes-demo/pipes-demo.component').then(m => m.PipesDemoComponent)
  },
  {
    path: 'lifecycle',
    loadComponent: () => import('./lifecycle-demo/lifecycle-demo.component').then(m => m.LifecycleDemoComponent)
  }
];
