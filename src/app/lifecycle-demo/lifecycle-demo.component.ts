import { Component, signal, OnInit, OnDestroy, AfterViewInit, AfterViewChecked, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-lifecycle-demo',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './lifecycle-demo.component.html',
  styleUrl: './lifecycle-demo.component.scss'
})
export class LifecycleDemoComponent implements OnInit, OnDestroy, AfterViewInit, AfterViewChecked {
  logs = signal<string[]>([]);
  counter = signal(0);
  private intervalId: any;

  constructor(private cdr: ChangeDetectorRef) {
    this.addLog('Constructor called');
  }

  ngOnInit() {
    this.addLog('ngOnInit - Component initialized');
    // Start an interval to demonstrate lifecycle
    this.intervalId = setInterval(() => {
      this.counter.update(v => v + 1);
    }, 1000);
  }

  ngAfterViewInit() {
    this.addLog('ngAfterViewInit - View initialized');
  }

  ngAfterViewChecked() {
    // This runs frequently, so we'll limit logging
    if (this.counter() % 5 === 0) {
      this.addLog(`ngAfterViewChecked - View checked (counter: ${this.counter()})`);
    }
  }

  ngOnDestroy() {
    this.addLog('ngOnDestroy - Component destroyed');
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  private addLog(message: string) {
    const timestamp = new Date().toLocaleTimeString();
    this.logs.update(logs => [...logs, `[${timestamp}] ${message}`]);
  }

  clearLogs() {
    this.logs.set([]);
  }
}

