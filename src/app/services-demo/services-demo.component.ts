import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DataService, User } from '../services/data.service';

@Component({
  selector: 'app-services-demo',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './services-demo.component.html',
  styleUrl: './services-demo.component.scss'
})
export class ServicesDemoComponent {
  // Modern way: using inject() function
  dataService = inject(DataService);

  // Expose signals from service
  users = this.dataService.users;
  count = this.dataService.count;

  newUser: User = {
    id: 0,
    name: '',
    email: ''
  };

  increment() {
    this.dataService.increment();
  }

  decrement() {
    this.dataService.decrement();
  }

  addUser() {
    if (this.newUser.name && this.newUser.email) {
      const maxId = Math.max(...this.users().map(u => u.id), 0);
      this.dataService.addUser({
        ...this.newUser,
        id: maxId + 1
      });
      this.newUser = { id: 0, name: '', email: '' };
    }
  }

  removeUser(id: number) {
    this.dataService.removeUser(id);
  }
}

