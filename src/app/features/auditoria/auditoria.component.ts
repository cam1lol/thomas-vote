import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../core/services/data.service';

@Component({ selector:'app-auditoria', standalone:true, imports:[CommonModule], templateUrl:'./auditoria.component.html', styleUrls:['./auditoria.component.css'] })
export class AuditoriaComponent {
  constructor(public data: DataService) {}
  levelClass(l: string) { return l==='critical'?'badge-danger':l==='warn'?'badge-warn':'badge-blue'; }
  levelLabel(l: string) { return l==='critical'?'Crítico':l==='warn'?'Advertencia':'Info'; }
}
