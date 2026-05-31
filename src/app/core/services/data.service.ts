import { Injectable, signal } from '@angular/core';
import { Alert, Boletin, Candidate, Acta, AuditLog, ReglaQA, DeptCoverage } from '../models';

@Injectable({ providedIn: 'root' })
export class DataService {
  /* ── KPIs ─────────────────────────────────────────────── */
  mesasPct    = signal(78.4);
  mesasCount  = signal(84231);
  totalMesas  = signal(107416);
  votosProc   = signal(22100000);
  boletinesN  = signal(47);
  alertasN    = signal(3);
  calidadPct  = signal(99.69);
  actasVal    = signal(84013);

  /* ── Hourly transmission ───────────────────────────────── */
  hourlyData = [
    { h:'08h', mesas:30, votos:22 }, { h:'09h', mesas:52, votos:40 },
    { h:'10h', mesas:75, votos:60 }, { h:'11h', mesas:88, votos:70 },
    { h:'12h', mesas:100,votos:82 }, { h:'13h', mesas:95, votos:78 },
    { h:'14h', mesas:85, votos:65 }, { h:'15h', mesas:60, votos:48 },
    { h:'16h', mesas:42, votos:30 },
  ];

  /* ── Candidates ────────────────────────────────────────── */
  candidates = signal<Candidate[]>([
    { id:'c1', name:'Carlos Morales',  party:'Partido Progresista', color:'#185fa5', votes:9353300, pct:42.3 },
    { id:'c2', name:'Laura Restrepo', party:'Coalición Nacional',   color:'#d85a30', votes:7011700, pct:31.7 },
    { id:'c3', name:'Andrés Vargas',  party:'Movimiento Verde',     color:'#639922', votes:4003100, pct:18.1 },
    { id:'c4', name:'Voto en blanco', party:'—',                    color:'#9a8060', votes:1747900, pct: 7.9 },
  ]);

  /* ── Alerts ────────────────────────────────────────────── */
  alerts = signal<Alert[]>([
    { id:'a1', severity:'critical', title:'Suma de votos excede total de votantes',
      description:'La mesa 042 del Puesto La Candelaria registró 510 votos sobre un potencial de 498. Se requiere verificación inmediata del acta E-14 y suspensión del boletin hasta resolución.',
      location:'Mesa 042 · La Candelaria · Bogotá D.C.', time:'16:01:14',
      assignedTo:'Operador 3', status:'reviewing' },
    { id:'a2', severity:'warning', title:'87 actas E-14 con baja resolución de escaneo',
      description:'Las actas del departamento de Nariño presentan calidad de imagen inferior al umbral mínimo (72 DPI vs 150 DPI requerido). Se está coordinando re-digitalización con el CPD Pasto.',
      location:'Depto. Nariño · 87 mesas afectadas', time:'15:48:22',
      status:'reviewing' },
    { id:'a3', severity:'warning', title:'Retardo de transmisión en CPD Barranquilla',
      description:'El Centro de Procesamiento de Datos de Barranquilla presenta latencia superior a 18 minutos en los últimos 3 envíos. Se está monitoreando la conectividad del enlace redundante.',
      location:'CPD Barranquilla · Atlántico', time:'15:55:40',
      status:'open' },
  ]);

  /* ── Boletines ─────────────────────────────────────────── */
  boletines = signal<Boletin[]>([
    { id:'b47', number:47, title:'Boletin #47 — Transmisión en curso', status:'approval', mesasPct:78.4, mesasCount:84231, time:'16:02:31', depts:32, operator:'Op. Sistema', qaPassed:true },
    { id:'b46', number:46, title:'Boletin #46', status:'published', mesasPct:76.1, mesasCount:81702, time:'15:57:08', depts:32, operator:'adminThomas', qaPassed:true, approvedBy:'adminThomas' },
    { id:'b45', number:45, title:'Boletin #45', status:'published', mesasPct:74.0, mesasCount:79481, time:'15:52:44', depts:32, operator:'operador1',   qaPassed:true, approvedBy:'adminThomas' },
    { id:'b44', number:44, title:'Boletin #44 — Advertencia Nariño', status:'published', mesasPct:72.3, mesasCount:77604, time:'15:47:19', depts:32, operator:'adminThomas', qaPassed:false, approvedBy:'adminThomas' },
    { id:'b43', number:43, title:'Boletin #43', status:'published', mesasPct:70.8, mesasCount:76010, time:'15:42:05', depts:32, operator:'operador1',   qaPassed:true, approvedBy:'adminThomas' },
    { id:'b42', number:42, title:'Boletin #42', status:'published', mesasPct:68.5, mesasCount:73560, time:'15:37:00', depts:32, operator:'adminThomas', qaPassed:true, approvedBy:'adminThomas' },
    { id:'b01', number:1,  title:'Boletin #01 — Apertura', status:'published', mesasPct:2.1, mesasCount:2255, time:'08:05:00', depts:12, operator:'adminThomas', qaPassed:true, approvedBy:'adminThomas' },
  ]);

  /* ── Actas QA ──────────────────────────────────────────── */
  actas = signal<Acta[]>([
    { id:'E14-042381', mesa:'042', dept:'Bogotá D.C.',   municipio:'La Candelaria', status:'critical', errorType:'Suma excede potencial', candidateA:312, candidateB:198, candidateC:0, total:510, potencial:498, timestamp:'16:01:08' },
    { id:'E14-031204', mesa:'031', dept:'Nariño',         municipio:'Pasto',         status:'warning',  errorType:'Imagen baja calidad',   candidateA:0,   candidateB:0,   candidateC:0, total:0,   potencial:420, timestamp:'15:48:15' },
    { id:'E14-071093', mesa:'071', dept:'Antioquia',      municipio:'Medellín',      status:'warning',  errorType:'Blanco anómalamente alto',candidateA:89, candidateB:42,  candidateC:11,total:131, potencial:400, timestamp:'15:30:00' },
    { id:'E14-098722', mesa:'011', dept:'Valle del Cauca',municipio:'Cali',          status:'ok',       candidateA:201, candidateB:155, candidateC:44, total:400, potencial:420, timestamp:'14:55:20' },
    { id:'E14-055481', mesa:'055', dept:'Santander',      municipio:'Bucaramanga',   status:'ok',       candidateA:178, candidateB:122, candidateC:55, total:355, potencial:380, timestamp:'14:12:05' },
    { id:'E14-012301', mesa:'012', dept:'Bolívar',        municipio:'Cartagena',     status:'ok',       candidateA:221, candidateB:190, candidateC:30, total:441, potencial:460, timestamp:'13:48:40' },
  ]);

  /* ── Reglas QA ─────────────────────────────────────────── */
  reglasQA: ReglaQA[] = [
    { id:'r1', name:'Suma votos = total votos',    status:'pass', count:84210, description:'Verificación aritmética de votos por candidato vs total declarado' },
    { id:'r2', name:'Firma de jurado presente',    status:'pass', count:84118, description:'El acta debe contener al menos una firma de jurado de votación' },
    { id:'r3', name:'Votos ≤ potencial de mesa',   status:'fail', count:3,     description:'Los votos totales no pueden exceder el número de votantes habilitados' },
    { id:'r4', name:'Calidad imagen escaneo ≥150 DPI', status:'warn', count:87, description:'La imagen digitalizada debe superar el umbral de resolución mínimo' },
    { id:'r5', name:'Código de mesa válido',       status:'pass', count:84231, description:'El código debe existir en el censo electoral y corresponder al municipio' },
    { id:'r6', name:'Timestamp en rango electoral',status:'pass', count:84209, description:'La hora de registro debe ser posterior a apertura y anterior a cierre' },
    { id:'r7', name:'Sin duplicados de mesa',      status:'pass', count:0,     description:'Cada mesa puede reportar resultados una única vez por proceso' },
    { id:'r8', name:'Candidatos en lista oficial', status:'pass', count:84231, description:'Los candidatos registrados deben corresponder a los inscritos en el proceso' },
  ];

  /* ── Audit log ─────────────────────────────────────────── */
  auditLogs: AuditLog[] = [
    { id:'log1', action:'Boletin publicado',          module:'Boletines',      user:'adminThomas', timestamp:'16:02:45', detail:'Boletin #46 publicado exitosamente. 81,702 mesas procesadas.', level:'info' },
    { id:'log2', action:'Alerta crítica generada',    module:'Control Calidad',user:'Sistema',     timestamp:'16:01:14', detail:'Mesa 042 La Candelaria: suma de votos excede potencial. Asignado a Operador 3.', level:'critical' },
    { id:'log3', action:'QA aprobado',                module:'Control Calidad',user:'adminThomas', timestamp:'15:58:10', detail:'Boletin #46 pasó todas las reglas de validación automática.', level:'info' },
    { id:'log4', action:'Advertencia de imagen',      module:'Control Calidad',user:'Sistema',     timestamp:'15:48:22', detail:'87 actas de Nariño con resolución insuficiente. Coordinando re-escaneo.', level:'warn' },
    { id:'log5', action:'Boletin publicado',          module:'Boletines',      user:'adminThomas', timestamp:'15:52:55', detail:'Boletin #45 publicado exitosamente. 79,481 mesas procesadas.', level:'info' },
    { id:'log6', action:'Sesión iniciada',            module:'Auth',           user:'adminThomas', timestamp:'07:55:10', detail:'Inicio de sesión desde IP 192.168.1.10. Proceso: Presidencial 2026.', level:'info' },
    { id:'log7', action:'Configuración actualizada',  module:'Configuración',  user:'adminThomas', timestamp:'07:58:30', detail:'Parámetros del proceso actualizados: 107,416 mesas, umbral alerta 0.5%.', level:'info' },
  ];

  /* ── Dept coverage — 32 departamentos ─────────────────── */
  deptCoverage: DeptCoverage[] = [
    { name:'Bogotá D.C.',        code:'DC',  mesasPct:92.1, status:'ok',       totalMesas:14200, informadas:13082 },
    { name:'Antioquia',          code:'AN',  mesasPct:85.4, status:'ok',       totalMesas:18900, informadas:16141 },
    { name:'Valle del Cauca',    code:'VC',  mesasPct:81.0, status:'ok',       totalMesas:12300, informadas:9963  },
    { name:'Cundinamarca',       code:'CU',  mesasPct:78.5, status:'ok',       totalMesas:8200,  informadas:6437  },
    { name:'Atlántico',          code:'AT',  mesasPct:60.2, status:'warning',  totalMesas:6800,  informadas:4094  },
    { name:'Nariño',             code:'NA',  mesasPct:44.1, status:'critical', totalMesas:5200,  informadas:2293  },
    { name:'Santander',          code:'SA',  mesasPct:79.8, status:'ok',       totalMesas:7100,  informadas:5666  },
    { name:'Bolívar',            code:'BO',  mesasPct:72.3, status:'ok',       totalMesas:5500,  informadas:3977  },
    { name:'Boyacá',             code:'BY',  mesasPct:82.1, status:'ok',       totalMesas:6300,  informadas:5175  },
    { name:'Córdoba',            code:'CO',  mesasPct:55.0, status:'warning',  totalMesas:6200,  informadas:3410  },
    { name:'Magdalena',          code:'MA',  mesasPct:67.4, status:'warning',  totalMesas:5100,  informadas:3437  },
    { name:'Tolima',             code:'TO',  mesasPct:83.2, status:'ok',       totalMesas:5800,  informadas:4826  },
    { name:'Cauca',              code:'CA',  mesasPct:70.1, status:'ok',       totalMesas:4900,  informadas:3435  },
    { name:'Norte de Santander', code:'NS',  mesasPct:76.5, status:'ok',       totalMesas:4600,  informadas:3519  },
    { name:'Risaralda',          code:'RI',  mesasPct:88.3, status:'ok',       totalMesas:3200,  informadas:2826  },
    { name:'Caldas',             code:'CL',  mesasPct:86.7, status:'ok',       totalMesas:3400,  informadas:2948  },
    { name:'Huila',              code:'HU',  mesasPct:79.2, status:'ok',       totalMesas:3800,  informadas:3010  },
    { name:'Meta',               code:'ME',  mesasPct:73.8, status:'ok',       totalMesas:3100,  informadas:2288  },
    { name:'Cesar',              code:'CE',  mesasPct:64.3, status:'warning',  totalMesas:3600,  informadas:2315  },
    { name:'Quindío',            code:'QU',  mesasPct:89.5, status:'ok',       totalMesas:2200,  informadas:1969  },
    { name:'Sucre',              code:'SU',  mesasPct:58.1, status:'warning',  totalMesas:2900,  informadas:1685  },
    { name:'La Guajira',         code:'LG',  mesasPct:49.7, status:'warning',  totalMesas:2400,  informadas:1193  },
    { name:'Chocó',              code:'CH',  mesasPct:31.2, status:'critical', totalMesas:3500,  informadas:1092  },
    { name:'Casanare',           code:'CS',  mesasPct:77.4, status:'ok',       totalMesas:1800,  informadas:1393  },
    { name:'Arauca',             code:'AR',  mesasPct:65.0, status:'warning',  totalMesas:1200,  informadas:780   },
    { name:'Caquetá',            code:'CQ',  mesasPct:52.3, status:'warning',  totalMesas:1600,  informadas:837   },
    { name:'Putumayo',           code:'PU',  mesasPct:48.9, status:'warning',  totalMesas:1400,  informadas:685   },
    { name:'Amazonas',           code:'AM',  mesasPct:38.5, status:'critical', totalMesas:800,   informadas:308   },
    { name:'Vichada',            code:'VI',  mesasPct:42.1, status:'critical', totalMesas:600,   informadas:253   },
    { name:'Guainía',            code:'GU',  mesasPct:35.7, status:'critical', totalMesas:500,   informadas:179   },
    { name:'Vaupés',             code:'VA',  mesasPct:33.0, status:'critical', totalMesas:450,   informadas:149   },
    { name:'San Andrés',         code:'SI',  mesasPct:91.2, status:'ok',       totalMesas:320,   informadas:292   },
  ];

  /* ── Métodos de mutación ───────────────────────────────── */
  publishBoletin(id: string, approvedBy: string): void {
    this.boletines.update(list =>
      list.map(b => b.id === id ? { ...b, status: 'published' as const, approvedBy } : b)
    );
    this.auditLogs = [{
      id: `log${Date.now()}`,
      action: 'Boletin publicado',
      module: 'Boletines',
      user: approvedBy,
      timestamp: new Date().toLocaleTimeString('es-CO', { hour12: false }),
      detail: `Boletin publicado exitosamente por ${approvedBy}.`,
      level: 'info'
    }, ...this.auditLogs];
  }

  updateAlertStatus(id: string, status: 'open' | 'reviewing' | 'resolved'): void {
    this.alerts.update(list =>
      list.map(a => a.id === id ? { ...a, status } : a)
    );
  }

  addAlert(alert: Alert): void {
    this.alerts.update(list => [alert, ...list]);
    this.alertasN.set(this.alerts().length);
  }

  /* ── Live simulation ───────────────────────────────────── */
  startLive(): void {
    setInterval(() => {
      const cur = this.mesasPct();
      if (cur >= 99.9) return;
      const delta = +(Math.random() * 0.08).toFixed(2);
      const newPct = Math.min(+(cur + delta).toFixed(1), 99.9);
      this.mesasPct.set(newPct);
      this.mesasCount.set(Math.round(newPct / 100 * this.totalMesas()));
      const votosDelta = Math.round(delta / 100 * 28_200_000 * 0.8);
      this.votosProc.set(Math.min(this.votosProc() + votosDelta, 22_800_000));
    }, 8000);
  }
}
