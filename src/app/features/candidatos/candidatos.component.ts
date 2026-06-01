import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../core/services/data.service';
import { Candidate } from '../../core/models';

interface DeptResult { dept: string; mesasPct: number; pct: number; }

@Component({
  selector: 'app-candidatos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './candidatos.component.html',
  styleUrls: ['./candidatos.component.css']
})
export class CandidatosComponent {
  selected = signal<Candidate | null>(null);

  constructor(public data: DataService) {}

  open(c: Candidate) { this.selected.set(c); }
  close() { this.selected.set(null); }

  get total() { return this.data.candidates().reduce((s, c) => s + c.votes, 0); }

  getDeptResults(c: Candidate): DeptResult[] {
    const offsets = [5, -3, 7, -5, 4, -2, 6, -4];
    return this.data.deptCoverage.slice(0, 8).map((d, i) => ({
      dept: d.name,
      mesasPct: d.mesasPct,
      pct: Math.max(1, Math.min(99, Math.round(c.pct + offsets[i])))
    }));
  }
}
