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
      title: 'Komponenty',
      description: 'Poznaj @Input, @Output, Komponenty i komunikacja między komponentami',
      route: '/components'
    },
    {
      title: 'Serwisy i Wstrzykiwanie Zależności',
      description: 'Zrozum jak tworzyć i wstrzykiwać serwisy, udostępniać dane między komponentami',
      route: '/services'
    },
    {
      title: 'Nawigacja',
      description: 'Opanuj routing Angulara, parametry tras, strażników i leniwe ładowanie',
      route: '/routing'
    },
    {
      title: 'Formularze',
      description: 'Formularze oparte na szablonach i reaktywne, walidacja i kontrolki formularzy',
      route: '/forms'
    },
    {
      title: 'Klient HTTP',
      description: 'Wykonywanie wywołań API, obsługa odpowiedzi i zarządzanie interceptami HTTP',
      route: '/http'
    },
    {
      title: 'Dyrektywy',
      description: 'Wbudowane dyrektywy (*ngIf, *ngFor) i tworzenie własnych dyrektyw',
      route: '/directives'
    },
    {
      title: 'Strumienie',
      description: 'Transformuj dane za pomocą wbudowanych strumieni i twórz własne strumienie',
      route: '/pipes'
    },
    {
      title: 'Uchwyty cyklu życia',
      description: 'Zrozum cykl życia komponentu: ngOnInit, ngOnDestroy i więcej',
      route: '/lifecycle'
    }
  ];
}

