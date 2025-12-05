import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  features = [
    {
      title: 'Components',
      description: 'Learn about @Input, @Output, component communication, and standalone components',
      route: '/components'
    },
    {
      title: 'Services & Dependency Injection',
      description: 'Understand how to create and inject services, share data between components',
      route: '/services'
    },
    {
      title: 'Routing',
      description: 'Master Angular routing, route parameters, guards, and lazy loading',
      route: '/routing'
    },
    {
      title: 'Forms',
      description: 'Template-driven and reactive forms, validation, and form controls',
      route: '/forms'
    },
    {
      title: 'HTTP Client',
      description: 'Make API calls, handle responses, and manage HTTP interceptors',
      route: '/http'
    },
    {
      title: 'Directives',
      description: 'Built-in directives (*ngIf, *ngFor) and custom directive creation',
      route: '/directives'
    },
    {
      title: 'Pipes',
      description: 'Transform data with built-in pipes and create custom pipes',
      route: '/pipes'
    },
    {
      title: 'Lifecycle Hooks',
      description: 'Understand component lifecycle: ngOnInit, ngOnDestroy, and more',
      route: '/lifecycle'
    }
  ];
}

