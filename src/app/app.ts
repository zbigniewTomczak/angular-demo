import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('Angular Learning Demo');
  
  navItems = [
    { path: '/', label: 'Home' },
    { path: '/components', label: 'Components' },
    { path: '/services', label: 'Services' },
    { path: '/routing', label: 'Routing' },
    { path: '/forms', label: 'Forms' },
    { path: '/http', label: 'HTTP Client' },
    { path: '/directives', label: 'Directives' },
    { path: '/pipes', label: 'Pipes' },
    { path: '/lifecycle', label: 'Lifecycle Hooks' }
  ];
}
