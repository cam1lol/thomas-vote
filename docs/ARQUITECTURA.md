# Arquitectura del sistema ThomasVote

## Patrón de diseño

El proyecto sigue una arquitectura de **Feature Modules con Standalone Components**, la forma recomendada en Angular 17+.

```
App (root)
├── Login (lazy)
└── Shell (lazy, guarded)
    ├── Dashboard (lazy)
    ├── Boletines (lazy)
    ├── Calidad (lazy)
    ├── Candidatos (lazy)
    └── Auditoria (lazy)
```

## Gestión de estado

Se usa **Angular Signals** exclusivamente, sin NgRx ni BehaviorSubjects:

```typescript
// En DataService
mesasPct = signal(78.4);          // estado primitivo
candidates = signal<Candidate[]>([...]);  // estado de colección

// En componentes — computed automático
filtered = computed(() => this.data.boletines().filter(...));
```

## Flujo de autenticación

```
Login → AuthService.login() → sessionStorage → authGuard → Shell
```

## Mock data

`DataService` actúa como capa de datos completa. Cuando se conecte la API real, solo hay que reemplazar los signals por llamadas HTTP manteniendo la misma interfaz.

## Contexto empresarial

Thomas Processing gestiona estos flujos reales:
1. Recepción de actas E-14 desde 107,416 mesas
2. Digitalización y validación automática
3. Generación de boletines cada 5 minutos
4. Publicación a medios y Registraduría
