import { Injectable, signal } from '@angular/core';

export interface Toast {
  id: string;
  type: 'ok' | 'warn' | 'danger' | 'info';
  title: string;
  msg: string;
  leaving?: boolean;
}

@Injectable({ providedIn: 'root' })
export class ToastService {
  private _toasts = signal<Toast[]>([]);
  readonly toasts = this._toasts.asReadonly();

  add(type: Toast['type'], title: string, msg: string): void {
    const id = Date.now().toString();
    this._toasts.update(t => [...t, { id, type, title, msg }]);
    setTimeout(() => this.remove(id), 5500);
  }

  remove(id: string): void {
    this._toasts.update(t => t.map(x => x.id === id ? { ...x, leaving: true } : x));
    setTimeout(() => this._toasts.update(t => t.filter(x => x.id !== id)), 350);
  }
}
