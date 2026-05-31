import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../core/services/data.service';
import { AuthService } from '../../core/services/auth.service';
import { ToastService } from '../../shared/services/toast.service';
import { Boletin, BoletinStatus } from '../../core/models';

@Component({
  selector: 'app-boletines',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './boletines.component.html',
  styleUrls: ['./boletines.component.css']
})
export class BoletinesComponent {
  filter = signal<BoletinStatus | 'all'>('all');
  selected = signal<Boletin | null>(null);
  showNewModal = signal(false);
  newTitle = signal('');

  activeStep = computed(() => {
    const bols = this.data.boletines();
    if (bols.some(b => b.status === 'approval')) return 3;
    if (bols.some(b => b.status === 'qa')) return 2;
    if (bols.some(b => b.status === 'draft')) return 1;
    return 4;
  });

  filtered = computed(() => {
    const f = this.filter();
    return f === 'all' ? this.data.boletines() : this.data.boletines().filter(b => b.status === f);
  });

  constructor(
    public data: DataService,
    public auth: AuthService,
    private toast: ToastService
  ) {}

  statusLabel(s: string) {
    const m: Record<string,string> = { published:'Publicado', approval:'Aprobación', draft:'Borrador', qa:'QA', error:'Error' };
    return m[s] ?? s;
  }

  statusClass(s: string) {
    return { published:'badge-ok', approval:'badge-blue', draft:'badge-draft', qa:'badge-warn', error:'badge-danger' }[s] ?? 'badge-draft';
  }

  open(b: Boletin) { this.selected.set(b); }
  close() { this.selected.set(null); }
  setFilter(f: BoletinStatus | 'all') { this.filter.set(f); }

  publish(b: Boletin, event: Event) {
    event.stopPropagation();
    const user = this.auth.user()!.name;
    this.data.publishBoletin(b.id, user);
    this.data.boletinesN.update(n => n + 1);
    this.toast.add('ok', 'Boletin publicado', `B-${b.number.toString().padStart(3,'0')} publicado por ${user}`);
    this.close();
  }

  openNew() { this.showNewModal.set(true); this.newTitle.set(''); }
  closeNew() { this.showNewModal.set(false); }

  createBoletin() {
    const title = this.newTitle();
    if (!title.trim()) return;
    const next: Boletin = {
      id: `b${Date.now()}`,
      number: this.data.boletines().length + 1,
      title,
      status: 'draft',
      mesasPct: 0,
      mesasCount: 0,
      time: new Date().toLocaleTimeString('es-CO', { hour12: false }),
      depts: 0,
      operator: this.auth.user()!.name,
      qaPassed: false
    };
    this.data.boletines.update(list => [next, ...list]);
    this.toast.add('info', 'Borrador creado', `${title} creado como borrador`);
    this.closeNew();
  }

  stepClass(step: number): string {
    const active = this.activeStep();
    if (step < active) return 'fc-done';
    if (step === active) return 'fc-active';
    return 'fc-idle';
  }

  stepContent(step: number): string {
    return step < this.activeStep() ? '✓' : step.toString();
  }

  stepSubLabel(step: number): string {
    const active = this.activeStep();
    if (step < active) return 'Completado';
    if (step === active) return 'En proceso';
    return 'Pendiente';
  }
}
