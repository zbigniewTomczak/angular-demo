import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReversePipe } from './reverse.pipe';

@Component({
  selector: 'app-pipes-demo',
  standalone: true,
  imports: [CommonModule, ReversePipe],
  templateUrl: './pipes-demo.component.html',
  styleUrl: './pipes-demo.component.scss'
})
export class PipesDemoComponent {
  currentDate = signal(new Date());
  price = signal(99.99);
  message = signal('Hello Angular Pipes');
  percentage = signal(0.456);
  jsonData = signal({ name: 'John', age: 30, city: 'New York' });
  text = signal('Ten tekst zostanie odwrócony');
  
  updateDate() {
    this.currentDate.set(new Date());
  }
  
  updatePrice() {
    this.price.set(Math.random() * 1000);
  }
}

