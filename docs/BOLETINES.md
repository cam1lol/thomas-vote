# Módulo de Boletines

## Estados del ciclo de vida

```
DRAFT → QA → APPROVAL → PUBLISHED
                ↓
             ERROR
```

| Estado | Descripción |
|---|---|
| `draft` | Datos cargados, pendiente de QA |
| `qa` | En validación automática |
| `approval` | Esperando aprobación de supervisor |
| `published` | Boletin publicado oficialmente |
| `error` | Falló alguna validación crítica |

## Reglas de negocio

- Solo `adminThomas` puede aprobar boletines
- Un boletin no puede publicarse con errores críticos activos
- Se emite un boletin cada 5 minutos durante la jornada
- Cada boletin incluye resultados de todos los departamentos activos

## KPIs del módulo

- Tiempo promedio de aprobación: < 3 minutos
- Tasa de boletines sin error: > 99%
- Frecuencia de emisión: cada 5 min
