import { Routes } from '@angular/router';
import { authGuard, adminGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  {
    path: 'login',
    loadComponent: () => import('./features/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'app',
    loadComponent: () => import('./shared/components/shell/shell.component').then(m => m.ShellComponent),
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard',    loadComponent: () => import('./features/dashboard/dashboard.component').then(m => m.DashboardComponent) },
      { path: 'boletines',    loadComponent: () => import('./features/boletines/boletines.component').then(m => m.BoletinesComponent) },
      { path: 'calidad',      loadComponent: () => import('./features/calidad/calidad.component').then(m => m.CalidadComponent) },
      { path: 'candidatos',   loadComponent: () => import('./features/candidatos/candidatos.component').then(m => m.CandidatosComponent) },
      { path: 'auditoria',    loadComponent: () => import('./features/auditoria/auditoria.component').then(m => m.AuditoriaComponent) },
      {
        path: 'configuracion',
        loadComponent: () => import('./features/configuracion/configuracion.component').then(m => m.ConfiguracionComponent),
        canActivate: [adminGuard]
      },
    ]
  },
  { path: '**', redirectTo: '/login' }
];
