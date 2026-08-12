import { Injectable, signal } from '@angular/core';

export interface ToastMessage {
  id: number;
  message: string;
  type: 'success' | 'error' | 'info';
}

@Injectable({
  providedIn: 'root'
})
export class Toast {
  private currentToasts = signal<ToastMessage[]>([]);
  public toasts = this.currentToasts.asReadonly();
  private nextId = 0;

  show(message: string, type: 'success' | 'error' | 'info' = 'success', duration = 3000) {
    const id = this.nextId++;
    const newToast: ToastMessage = { id, message, type };
    
    this.currentToasts.update(toasts => [...toasts, newToast]);

    setTimeout(() => {
      this.remove(id);
    }, duration);
  }

  remove(id: number) {
    this.currentToasts.update(toasts => toasts.filter(t => t.id !== id));
  }
}
