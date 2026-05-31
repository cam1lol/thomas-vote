import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  username = '';
  password = '';
  showPass = false;
  loading  = signal(false);
  error    = signal('');
  shake    = signal(false);

  particles: string[] = Array.from({ length: 18 }, (_, i) => {
    const size = 4 + Math.random() * 8;
    const left = Math.random() * 100;
    const delay = Math.random() * 8;
    const dur   = 6 + Math.random() * 10;
    const top   = Math.random() * 100;
    return `width:${size}px;height:${size}px;left:${left}%;top:${top}%;animation-delay:${delay}s;animation-duration:${dur}s`;
  });

  constructor(private auth: AuthService, private router: Router) {
    if (this.auth.isLoggedIn()) this.router.navigate(['/app/dashboard']);
  }

  async onLogin() {
    if (!this.username || !this.password) {
      this.triggerError('Por favor ingresa usuario y contraseña.');
      return;
    }
    this.loading.set(true);
    this.error.set('');
    await new Promise(r => setTimeout(r, 900));
    const ok = this.auth.login(this.username, this.password);
    this.loading.set(false);
    if (ok) {
      this.router.navigate(['/app/dashboard']);
    } else {
      this.triggerError('Credenciales incorrectas. Verifica tu usuario y contraseña.');
    }
  }

  private triggerError(msg: string) {
    this.error.set(msg);
    this.shake.set(false);
    setTimeout(() => this.shake.set(true), 10);
    setTimeout(() => this.shake.set(false), 620);
  }

  onKeydown(e: KeyboardEvent) {
    if (e.key === 'Enter') this.onLogin();
  }
}
