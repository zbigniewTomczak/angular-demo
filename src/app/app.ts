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
  protected readonly title = signal('Angular Po Polsku');
  
  navItems = [
    { path: '/', label: 'Dom' },
    { path: '/components', label: 'Komponenty' },
    { path: '/services', label: 'Serwisy' },
    { path: '/routing', label: 'Nawigacja' },
    { path: '/forms', label: 'Formularze' },
    { path: '/http', label: 'Klient HTTP' },
    { path: '/directives', label: 'Dyrektywy' },
    { path: '/pipes', label: 'Strumienie' },
    { path: '/lifecycle', label: 'Uchwyty cyklu życia' }
  ];
}
