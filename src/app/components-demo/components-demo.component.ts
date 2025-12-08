import { Component, Input, Output, EventEmitter, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChildComponent } from './child/child.component';

@Component({
  selector: 'app-components-demo',
  standalone: true,
  imports: [CommonModule, ChildComponent],
  templateUrl: './components-demo.component.html',
  styleUrl: './components-demo.component.scss'
})
export class ComponentsDemoComponent {
  // Using signals for reactive state
  parentMessage = signal('Witaj od komponentu rodzica!');
  counter = signal(0);
  receivedMessage = signal('');

  // Regular properties
  items = ['Item 1', 'Item 2', 'Item 3'];
  selectedItem = '';

  updateMessage() {
    this.parentMessage.set(`Zaktualizowano o ${new Date().toLocaleTimeString()}`);
  }

  incrementCounter() {
    this.counter.update(value => value + 1);
  }

  onChildMessage(message: string) {
    this.receivedMessage.set(message);
  }

  onItemSelected(item: string) {
    this.selectedItem = item;
  }
}

