import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-routing-demo',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './routing-demo.component.html',
  styleUrl: './routing-demo.component.scss'
})
export class RoutingDemoComponent {
  constructor(
    private router: Router,
    private route: ActivatedRoute
  ) {}

  navigateToHome() {
    this.router.navigate(['/']);
  }

  navigateWithParams() {
    this.router.navigate(['/routing', 'user', '123']);
  }

  navigateWithQueryParams() {
    this.router.navigate(['/routing'], {
      queryParams: { page: 1, sort: 'name' }
    });
  }
}

