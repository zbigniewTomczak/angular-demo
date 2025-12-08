import { Injectable, signal } from '@angular/core';

export interface User {
  id: number;
  name: string;
  email: string;
}

@Injectable({
  providedIn: 'root' // Makes it a singleton service
})
export class DataService {
  // Using signals for reactive state
  private usersSignal = signal<User[]>([
    { id: 1, name: 'Jan Kowalski', email: 'jan.kowalski@example.com' },
    { id: 2, name: 'Anna Nowak', email: 'anna.nowak@example.com' },
    { id: 3, name: 'Piotr Wiśniewski', email: 'piotr.wisniewski@example.com' }
  ]);

  // Expose readonly signal
  readonly users = this.usersSignal.asReadonly();

  private counter = signal(0);
  readonly count = this.counter.asReadonly();

  increment() {
    this.counter.update(value => value + 1);
  }

  decrement() {
    this.counter.update(value => value - 1);
  }

  addUser(user: User) {
    this.usersSignal.update(users => [...users, user]);
  }

  removeUser(id: number) {
    this.usersSignal.update(users => users.filter(u => u.id !== id));
  }

  getMessage(): string {
    return 'Witaj od serwisu DataService!';
  }
}

