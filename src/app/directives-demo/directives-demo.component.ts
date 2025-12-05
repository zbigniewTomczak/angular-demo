import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HighlightDirective } from './highlight.directive';

@Component({
  selector: 'app-directives-demo',
  standalone: true,
  imports: [CommonModule, HighlightDirective],
  templateUrl: './directives-demo.component.html',
  styleUrl: './directives-demo.component.scss'
})
export class DirectivesDemoComponent {
  showContent = signal(true);
  items = signal(['Apple', 'Banana', 'Cherry', 'Date']);
  currentClass = signal('primary');
  
  toggleContent() {
    this.showContent.update(value => !value);
  }
  
  addItem() {
    const fruits = ['Elderberry', 'Fig', 'Grape', 'Honeydew'];
    const randomFruit = fruits[Math.floor(Math.random() * fruits.length)];
    this.items.update(items => [...items, randomFruit]);
  }
  
  removeItem(index: number) {
    this.items.update(items => items.filter((_, i) => i !== index));
  }
  
  changeClass() {
    const classes = ['primary', 'success', 'warning', 'danger'];
    const currentIndex = classes.indexOf(this.currentClass());
    const nextIndex = (currentIndex + 1) % classes.length;
    this.currentClass.set(classes[nextIndex]);
  }
}

