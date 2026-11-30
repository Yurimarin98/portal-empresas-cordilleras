# Riesgos técnicos — DS-FE-20261119-slp6

| Riesgo | Probabilidad | Impacto | Mitigación |
|---|---|---|---|
| Degradación de UI o tareas largas (> 100 ms) con 50.000 movimientos | Media | Alto | Paginación/ventana controlada, `track` estable en `@for`, `OnPush` y cálculos derivados eficientes |
| Respuestas tardías de búsquedas sobrescribiendo búsquedas recientes | Media | Medio | Uso de `switchMap` / cancelación o descarte de respuestas de consultas obsoletas |
| Fugas de memoria tras múltiples cambios de pantalla (similar a INC-2291) | Media | Alto | Liberar listeners/suscripciones al destruir vistas y evitar closures reteniendo colecciones grandes |
| Exceder el límite de 60 req/min o perder sesión (5 min inactividad / 30 min absoluto) | Media | Alto | Centralizar manejo de sesión, manejar `429` (`Retry-After`), `401` y `409` (`SESION_LIMITE_ABSOLUTO`) y conservar borrador en memoria |
| XSS o alteración de descripciones ingresadas por pagadores | Baja | Alto | Conservar `description` intacta en el modelo y renderizarla como texto plano en plantilla (sin `[innerHTML]`) |
| Exposición de datos de clientes o terceros en almacenamiento o consola | Baja | Crítico | Prohibir `localStorage`, `sessionStorage`, `IndexedDB`, cookies y `console.log` con datos sensibles; limpiar estado al vencer sesión |
| Indisponibilidad del núcleo durante cierre contable (`503 CORE_EN_CIERRE`) | Media | Medio | Mapear `503` a estado específico indicando esperar el fin del cierre contable o reintentar según `Retry-After` |
 
