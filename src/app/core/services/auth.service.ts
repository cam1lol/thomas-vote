import { Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';
import { User } from '../models';

const VALID_USERS = [
  { username: 'adminThomas', password: 'thomas12345', name: 'Administrador Thomas', role: 'admin' },
  { username: 'operador1',   password: 'oper123',     name: 'Operador Regional 1', role: 'operator' },
];

@Injectable({ providedIn: 'root' })
export class AuthService {
  private _user = signal<User | null>(null);
  readonly user = this._user.asReadonly();
  readonly isLoggedIn = () => this._user() !== null;
  readonly isAdmin = () => this._user()?.role === 'admin';
  readonly roleLabel = () => this._user()?.role === 'admin' ? 'ADMIN' : 'OPERADOR';

  constructor(private router: Router) {
    const saved = sessionStorage.getItem('tv_user');
    if (saved) this._user.set(JSON.parse(saved));
  }

  login(username: string, password: string): boolean {
    const match = VALID_USERS.find(u => u.username === username && u.password === password);
    if (!match) return false;
    const user: User = { username: match.username, name: match.name, role: match.role };
    this._user.set(user);
    sessionStorage.setItem('tv_user', JSON.stringify(user));
    return true;
  }

  logout(): void {
    this._user.set(null);
    sessionStorage.removeItem('tv_user');
    this.router.navigate(['/login']);
  }
}
