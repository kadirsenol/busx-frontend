// src/app/core/components/toast/toast.component.ts
import { Component, OnInit } from '@angular/core';
import { trigger, style, transition, animate } from '@angular/animations';
import { ToastMessage } from '../../core/service-models/toast-message';
import { ToastService } from '../../core/services/toast-service/toast.service';

@Component({
  selector: 'app-toast',
  standalone:false,
  template: `
    <div class="toast-container">
      <div *ngFor="let t of toasts" [@fadeAnimation] class="toast" [ngClass]="t.type">
        {{ t.message }}
      </div>
    </div>
  `,
  styles: [`
    .toast-container {
      position: fixed;
      bottom: 1rem;
      right: 1rem;
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
      z-index: 9999;
    }
    .toast {
      padding: 1rem 1.5rem;
      border-radius: 6px;
      color: white;
      min-width: 200px;
      max-width: 350px;
      box-shadow: 0 2px 10px rgba(0,0,0,0.2);
      font-weight: 500;
    }
    .success { background-color: #28a745; }
    .error { background-color: #dc3545; }
    .info { background-color: #17a2b8; }
    .warning { background-color: #ffc107; color: #212529; }
  `],
  animations: [
    trigger('fadeAnimation', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(20px)' }),
        animate('300ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
      ]),
      transition(':leave', [
        animate('300ms ease-in', style({ opacity: 0, transform: 'translateY(20px)' }))
      ])
    ])
  ]
})
export class ToastComponent implements OnInit {
  toasts: ToastMessage[] = [];

  constructor(private toastService: ToastService) {}

  ngOnInit() {
    this.toastService.getToasts().subscribe(t => this.toasts = t);
  }
}
