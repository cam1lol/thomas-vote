# Módulo de Control de Calidad

## Reglas de validación automática (actas E-14)

| Regla | Descripción | Umbral |
|---|---|---|
| Suma aritmética | Votos por candidato = total declarado | 0 tolerancia |
| Firma de jurado | Al menos 1 firma presente | 0 tolerancia |
| Potencial de mesa | Total ≤ votantes habilitados | 0 tolerancia |
| Calidad imagen | Resolución ≥ 150 DPI | Advertencia si < 150 |
| Código de mesa | Existe en censo electoral | 0 tolerancia |
| Timestamp | En rango [apertura, cierre] | Advertencia si fuera |
| Sin duplicados | Cada mesa reporta 1 vez | 0 tolerancia |
| Candidatos válidos | Corresponden al proceso | 0 tolerancia |

## Umbrales del sistema

- **Error crítico**: requiere resolución antes del próximo boletin
- **Advertencia**: se registra pero no bloquea publicación
- **Tasa de calidad objetivo**: ≥ 99.5%

## Proceso de escalación

```
Detección automática → Alerta en sistema → Asignación a operador
→ Revisión manual → Resolución → Log en auditoría
```
