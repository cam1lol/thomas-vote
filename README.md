# ThomasVote — Sistema de Gestión de Boletines Electorales

> Práctica profesional · **Thomas Processing & Systems S.A.S.** · Colombia 2025-2026

## Descripción

**ThomasVote** es una aplicación web interna para la gestión, validación y publicación de boletines electorales en tiempo real. Simula el flujo que Thomas Processing opera durante jornadas electorales nacionales en Colombia.

## Demo
🔗 Aplicación desplegada: [https://cam1lol.github.io/thomas-vote/](https://cam1lol.github.io/thomas-vote/login)

🔗 Repositorio: [https://github.com/cam1lol/thomas-vote](https://github.com/cam1lol/thomas-vote)

## Stack

| Tecnología | Versión | Rol |
|---|---|---|
| Angular | 21 standalone | Framework frontend |
| Tailwind CSS | 4.0 | Estilos utilitarios |
| TypeScript | 5.x | Tipado estático |
| Angular Signals | nativo | Estado reactivo |

## Credenciales demo

```
Usuario:     adminThomas
Contraseña:  thomas12345
```

## Instalación

```bash
git clone https://github.com/tuusuario/thomas-vote.git
cd thomas-vote
npm install
ng serve      # dev → http://localhost:4200
ng build      # producción
```

## Módulos

| Módulo | Ruta | Descripción |
|---|---|---|
| Login | `/login` | Autenticación institucional |
| Dashboard | `/app/dashboard` | KPIs + alertas en tiempo real |
| Boletines | `/app/boletines` | Flujo Borrador→QA→Aprobación→Publicado |
| Control calidad | `/app/calidad` | Validación actas E-14 |
| Candidatos | `/app/candidatos` | Resultados parciales |
| Auditoría | `/app/auditoria` | Log eventos + cobertura |

## Estructura

```
src/app/
├── core/
│   ├── models/        # interfaces TypeScript
│   ├── services/      # AuthService, DataService (mock)
│   └── guards/        # authGuard
├── features/          # un componente por módulo
└── shared/
    └── components/
        └── shell/     # layout: sidebar + topbar + toasts
docs/                  # documentación técnica
```

## Features destacadas

- Toasts de alerta en tiempo real automáticos
- Modales de detalle para alertas, boletines y actas
- Sidebar colapsable
- Signals para estado reactivo
- Lazy loading por módulo
- Simulación live: mesas aumentan cada 8s

---
*Thomas Processing & Systems S.A.S. · Proyecto académico — datos simulados*
