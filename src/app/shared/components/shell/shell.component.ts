import { Component, OnInit, OnDestroy, signal, computed } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../core/services/auth.service';
import { DataService } from '../../../core/services/data.service';
import { ToastService } from '../../services/toast.service';

@Component({
  selector: 'app-shell',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './shell.component.html',
  styleUrls: ['./shell.component.css']
})
export class ShellComponent implements OnInit, OnDestroy {
  sideCollapsed = signal(false);
  alertBadgePop = signal(false);
  lastUpdateAgo = signal(0);

  private updateTimer?: ReturnType<typeof setInterval>;
  private liveResetTimer?: ReturnType<typeof setInterval>;
  private alertTimer?: ReturnType<typeof setTimeout>;

  toasts = computed(() => this.toast.toasts());

  constructor(
    public auth: AuthService,
    public data: DataService,
    public toast: ToastService,
    private router: Router
  ) {}

  ngOnInit() {
    this.data.startLive();
    this.startClock();
    this.simulateAlerts();
  }

  ngOnDestroy() {
    if (this.updateTimer) clearInterval(this.updateTimer);
    if (this.liveResetTimer) clearInterval(this.liveResetTimer);
    if (this.alertTimer) clearTimeout(this.alertTimer);
  }

  private startClock() {
    this.updateTimer = setInterval(() => {
      this.lastUpdateAgo.update(v => v + 1);
    }, 1000);
    this.liveResetTimer = setInterval(() => this.lastUpdateAgo.set(0), 8000);
  }

  private simulateAlerts() {
    const messages: Array<{ type: 'ok'|'warn'|'danger'|'info', title: string, msg: string }> = [
      { type: 'danger', title: 'Alerta crítica', msg: 'Mesa 042 · La Candelaria: suma de votos excede potencial.' },
      { type: 'warn',   title: 'Advertencia QA', msg: '87 actas de Nariño con baja resolución de imagen.' },
      { type: 'info',   title: 'Boletin publicado', msg: 'Boletin #46 publicado exitosamente — 76.1% mesas.' },
      { type: 'warn',   title: 'Retardo CPD', msg: 'CPD Barranquilla presenta +18 min de latencia.' },
      { type: 'ok',     title: 'QA aprobado', msg: 'Validación automática completada: 0 errores críticos.' },
    ];
    let i = 0;
    const show = () => {
      const m = messages[i % messages.length];
      this.toast.add(m.type, m.title, m.msg);
      if (m.type === 'danger' || m.type === 'warn') this.popAlertBadge();
      i++;
      this.alertTimer = setTimeout(show, 14000 + Math.random() * 8000);
    };
    this.alertTimer = setTimeout(show, 3500);
  }

  private popAlertBadge() {
    this.alertBadgePop.set(true);
    setTimeout(() => this.alertBadgePop.set(false), 400);
  }

  removeToast(id: string) { this.toast.remove(id); }
  logout() { this.auth.logout(); }
  toggleSide() { this.sideCollapsed.update(v => !v); }
}
