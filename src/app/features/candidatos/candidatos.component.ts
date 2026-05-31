import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../core/services/data.service';
import { Candidate } from '../../core/models';

@Component({ selector:'app-candidatos', standalone:true, imports:[CommonModule], templateUrl:'./candidatos.component.html', styleUrls:['./candidatos.component.css'] })
export class CandidatosComponent {
  selected = signal<Candidate|null>(null);
  constructor(public data: DataService) {}
  open(c: Candidate) { this.selected.set(c); }
  close() { this.selected.set(null); }
  get total() { return this.data.candidates().reduce((s,c) => s + c.votes, 0); }
}
