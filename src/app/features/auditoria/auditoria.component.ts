import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../core/services/data.service';
import { PaginatorComponent } from '../../shared/components/paginator/paginator.component';

@Component({
  selector: 'app-auditoria',
  standalone: true,
  imports: [CommonModule, PaginatorComponent],
  templateUrl: './auditoria.component.html',
  styleUrls: ['./auditoria.component.css']
})
export class AuditoriaComponent {
  moduleFilter = signal<string>('all');
  levelFilter  = signal<string>('all');
  logPage  = signal(1);
  deptPage = signal(1);
  readonly pageSize = 10;

  filtered = computed(() =>
    this.data.auditLogs.filter(l =>
      (this.moduleFilter() === 'all' || l.module === this.moduleFilter()) &&
      (this.levelFilter()  === 'all' || l.level  === this.levelFilter())
    )
  );

  pagedLogs = computed(() => {
    const start = (this.logPage() - 1) * this.pageSize;
    return this.filtered().slice(start, start + this.pageSize);
  });

  pagedDepts = computed(() => {
    const start = (this.deptPage() - 1) * this.pageSize;
    return this.data.deptCoverage.slice(start, start + this.pageSize);
  });

  get modules() {
    return [...new Set(this.data.auditLogs.map(l => l.module))];
  }

  constructor(public data: DataService) {}

  levelClass(l: string) { return l === 'critical' ? 'badge-danger' : l === 'warn' ? 'badge-warn' : 'badge-blue'; }
  levelLabel(l: string) { return l === 'critical' ? 'Crítico' : l === 'warn' ? 'Advertencia' : 'Info'; }

  setModule(m: string) { this.moduleFilter.set(m); this.logPage.set(1); }
  setLevel(l: string)  { this.levelFilter.set(l);  this.logPage.set(1); }

  exportCSV(): void {
    const headers = 'timestamp,accion,modulo,usuario,detalle,nivel';
    const rows = this.data.auditLogs.map(l =>
      `"${l.timestamp}","${l.action}","${l.module}","${l.user}","${l.detail}","${l.level}"`
    );
    const content = [headers, ...rows].join('\n');
    const blob = new Blob([content], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `auditoria-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }
}
