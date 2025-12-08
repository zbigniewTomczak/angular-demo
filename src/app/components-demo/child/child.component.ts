import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-child',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './child.component.html',
  styleUrl: './child.component.scss'
})
export class ChildComponent {
  @Input() message: string = '';
  @Input() counter: number = 0;
  
  @Output() messageEvent = new EventEmitter<string>();
  @Output() itemSelected = new EventEmitter<string>();

  items = ['Jabłko', 'Banan', 'Wiśnia'];

  sendMessage() {
    this.messageEvent.emit(`Dziecko mówi: Licznik wynosi ${this.counter}`);
  }

  selectItem(item: string) {
    this.itemSelected.emit(item);
  }
}

