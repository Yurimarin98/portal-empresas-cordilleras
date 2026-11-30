# Análisis de incidente — INC-2291 (v3.4.0)

## Resumen
En la versión `3.4.0` (desplegada el 10-nov-2026), los usuarios que alternaban frecuentemente entre **Movimientos** y **Beneficiarios** sufrían crecimiento continuo del heap JS, tareas largas y caída de pestaña por memoria, además de errores `429` en `POST /v1/sesion/extender`.

## Hipótesis iniciales vs. evidencia en las 40 líneas
- **Hipótesis del equipo A (página de 500 movimientos satura memoria):** insuficiente por sí sola; el usuario `u-6104` recorrió 30 páginas de 500 (15.000 movimientos) en 25 min sin cambiar de pantalla y mantuvo un heap estable de ~92 MB y 0 pestañas terminadas (líneas 31, 36).
- **Hipótesis del equipo B (fuga exclusiva de Edge 130):** descartada como causa única; el problema también ocurrió en Chrome 131 (heap de 39 MB a 260 MB con tareas largas promedio de 410 ms, líneas 08-10) y el 100 % de las pestañas terminadas en 24 h ocurrió en usuarios con **15 o más cambios de pantalla** (línea 35).

## Causa raíz
1. **Retención de instancias, listeners y DOM al navegar:** listeners `keydown` y `mousemove` registrados en `window` mantenían closures (`alActividad`) referenciando `PantallaMovimientos.paginas` (10 páginas de 500 movimientos), reteniendo 20 instancias de `PantallaMovimientos` y 2.140 nodos DOM separados tras 20 cambios de pantalla (líneas 20-24).
2. **Extensión de sesión acoplada a actividad en `PantallaMovimientos` (PR 412):** disparaba `POST /v1/sesion/extender` por actividad en pantalla, escalando de 3 llamadas/min a 62 llamadas/min tras 20 cambios de pantalla y superando el límite de 60 req/min del gateway (`429 Too Many Requests`, líneas 13-17, 25, 37).

## Cómo lo previene nuestra solución
- Limpieza explícita de suscripciones y listeners al destruir componentes (`takeUntilDestroyed` / `DestroyRef`), evitando retener instancias o nodos DOM entre navegaciones.
- Control de sesión desacoplado de eventos de UI ruidosos en la tabla y respetando el límite de 60 req/min y vencimientos de 5 min / 30 min.
- Renderizado eficiente con `@for` + `track`, `ChangeDetectionStrategy.OnPush` y control de concurrencia con `switchMap`.
 
