// src/app/core/services/toast/toast.service.ts
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { ToastMessage } from '../../service-models/toast-message';

@Injectable({ providedIn: 'root' })
export class ToastService {
  private toasts$ = new BehaviorSubject<ToastMessage[]>([]);
  private counter = 0;

  getToasts() {
    return this.toasts$.asObservable();
  }

  private addToast(toast: ToastMessage) {
    toast.id = ++this.counter;
    toast.duration = toast.duration || 5000; // default 3 saniye
    const current = this.toasts$.value;
    this.toasts$.next([...current, toast]);

    setTimeout(() => this.removeToast(toast.id), toast.duration);
  }

  removeToast(id: number) {
    this.toasts$.next(this.toasts$.value.filter(t => t.id !== id));
  }

  success(message: string, duration?: number) {
    this.addToast({ id: 0, type: 'success', message, duration });
  }

  error(message: string, duration?: number) {
    this.addToast({ id: 0, type: 'error', message, duration });
  }

  info(message: string, duration?: number) {
    this.addToast({ id: 0, type: 'info', message, duration });
  }

  warning(message: string, duration?: number) {
    this.addToast({ id: 0, type: 'warning', message, duration });
  }
}
