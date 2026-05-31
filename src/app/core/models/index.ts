export interface User { username: string; role: string; name: string; }

export type AlertSeverity = 'critical' | 'warning' | 'info';
export type BoletinStatus = 'draft' | 'qa' | 'approval' | 'published' | 'error';
export type ActaStatus = 'ok' | 'warning' | 'critical';

export interface Alert {
  id: string; severity: AlertSeverity; title: string;
  description: string; location: string;
  time: string; assignedTo?: string; status: 'open' | 'reviewing' | 'resolved';
}

export interface Boletin {
  id: string; number: number; title: string;
  status: BoletinStatus; mesasPct: number; mesasCount: number;
  time: string; depts: number; operator: string;
  qaPassed: boolean; approvedBy?: string;
}

export interface Candidate {
  id: string; name: string; party: string; color: string;
  votes: number; pct: number;
}

export interface Acta {
  id: string; mesa: string; dept: string; municipio: string;
  status: ActaStatus; errorType?: string;
  candidateA: number; candidateB: number; candidateC: number;
  total: number; potencial: number; timestamp: string;
}

export interface AuditLog {
  id: string; action: string; module: string;
  user: string; timestamp: string; detail: string;
  level: 'info' | 'warn' | 'critical';
}

export interface ReglaQA {
  id: string; name: string; status: 'pass' | 'fail' | 'warn';
  count: number; description: string;
}

export interface DeptCoverage {
  name: string; code: string; mesasPct: number;
  status: 'ok' | 'warning' | 'critical';
  totalMesas: number; informadas: number;
}
