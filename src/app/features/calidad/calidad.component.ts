import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../core/services/data.service';
import { ToastService } from '../../shared/services/toast.service';
import { Acta, Alert } from '../../core/models';

@Component({
  selector: 'app-calidad',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './calidad.component.html',
  styleUrls: ['./calidad.component.css']
})
export class CalidadComponent {
  selectedActa  = signal<Acta | null>(null);
  selectedAlert = signal<Alert | null>(null);

  warnTotal = computed(() =>
    this.data.actas().filter(a => a.status === 'warning').length +
    this.data.alerts().filter(a => a.severity === 'warning').length
  );

  actasTotal = computed(() => this.data.actas().length);

  candidateNames = computed(() =>
    this.data.candidates().slice(0, 3).map(c => c.name)
  );

  constructor(public data: DataService, private toast: ToastService) {}

  statusClass(s: string) { return { ok:'badge-ok', warning:'badge-warn', critical:'badge-danger' }[s] ?? 'badge-draft'; }
  statusLabel(s: string) { return { ok:'Validado', warning:'Advertencia', critical:'Crítico' }[s] ?? s; }

  openActa(a: Acta)   { this.selectedActa.set(a); }
  closeActa()         { this.selectedActa.set(null); }
  openAlert(a: Alert) { this.selectedAlert.set(a); }
  closeAlert()        { this.selectedAlert.set(null); }

  getSevClass(s: string) { return s==='critical'?'badge-danger':s==='warning'?'badge-warn':'badge-blue'; }

  escalateActa(acta: Acta): void {
    const newAlert: Alert = {
      id: `a${Date.now()}`,
      severity: 'critical',
      title: `Acta ${acta.id} escalada a revisión`,
      description: `El acta de la mesa ${acta.mesa} en ${acta.municipio}, ${acta.dept} fue escalada manualmente para revisión.`,
      location: `Mesa ${acta.mesa} · ${acta.municipio} · ${acta.dept}`,
      time: new Date().toLocaleTimeString('es-CO', { hour12: false }),
      status: 'open'
    };
    this.data.addAlert(newAlert);
    this.toast.add('warn', 'Acta escalada', `Acta ${acta.id} enviada a revisión`);
    this.closeActa();
  }

  markAlertReviewing(alert: Alert): void {
    this.data.updateAlertStatus(alert.id, 'reviewing');
    this.toast.add('info', 'Alerta en revisión', alert.title);
    this.closeAlert();
  }

  escalateAlert(alert: Alert): void {
    this.data.updateAlertStatus(alert.id, 'reviewing');
    this.toast.add('danger', 'Alerta escalada', `"${alert.title}" escalada a prioridad máxima`);
    this.closeAlert();
  }
}
