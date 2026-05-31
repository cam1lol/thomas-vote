import { Component, computed, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../core/services/data.service';
import { Alert, Boletin } from '../../core/models';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  selectedAlert  = signal<Alert | null>(null);
  selectedBoletin = signal<Boletin | null>(null);

  warnCount = computed(() => this.data.alerts().filter(a => a.severity === 'warning').length);
  critCount = computed(() => this.data.alerts().filter(a => a.severity === 'critical').length);

  votosPct  = computed(() => Math.round(this.data.votosProc() / 28_200_000 * 100));
  boletinPct = computed(() => Math.min(100, Math.round(this.data.boletinesN() / 72 * 100)));

  lastBoletinAgo = computed(() => {
    const last = this.data.boletines().find(b => b.status === 'published');
    if (!last) return '—';
    const [h, m] = last.time.split(':').map(Number);
    const now = new Date();
    const diff = Math.max(0, (now.getHours() - h) * 60 + (now.getMinutes() - m));
    return diff === 0 ? 'menos de 1 min' : `${diff} min`;
  });

  constructor(public data: DataService) {}

  ngOnInit() {}

  get votosM(): string {
    return (this.data.votosProc() / 1_000_000).toFixed(1) + 'M';
  }

  openAlert(a: Alert)    { this.selectedAlert.set(a); }
  closeAlert()           { this.selectedAlert.set(null); }
  openBoletin(b: Boletin) { this.selectedBoletin.set(b); }
  closeBoletin()          { this.selectedBoletin.set(null); }

  getSeverityClass(s: string) {
    return s === 'critical' ? 'badge-danger' : s === 'warning' ? 'badge-warn' : 'badge-blue';
  }
  getStatusClass(s: string) {
    return s === 'published' ? 'badge-ok' : s === 'approval' ? 'badge-blue' : s === 'error' ? 'badge-danger' : 'badge-warn';
  }
  getStatusLabel(s: string) {
    const m: Record<string,string> = { published:'Publicado', approval:'Aprobación', draft:'Borrador', qa:'QA', error:'Error' };
    return m[s] ?? s;
  }
}
