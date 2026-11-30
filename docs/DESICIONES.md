# Registro de decisiones — DS-FE-20261119-slp6
Inicio: <11:17> · Fin de la Parte 1: <12:00> · Fin: <>
 
## Supuestos
| # | Supuesto | Por qué lo asumí | Qué cambiaría si es falso |
|---|---|---|---|
| S-01 | La API simulada en memoria genera el lote mensual de forma determinista y sin exponer datos sensibles en logs o storage | El enunciado indica simular localmente la fuente con reglas de negocio y prohíbe guardar datos de clientes/terceros en storage, cookies o consola | Si el backend real exige persistencia o paginación estricta desde servidor, cambiaría el adaptador y el control de cursores sin tocar dominio ni casos de uso |
| S-02 | La puerta de enlace gestiona la cookie de sesión no legible por JS y el cliente envía `X-CSRF-Token` en peticiones mutadoras según su flujo | El contexto describe una puerta de enlace con cookie de sesión no accesible desde el cliente y requisito de `X-CSRF-Token` al modificar datos | Si el mecanismo de sesión o CSRF cambiara (por ejemplo, refresh token explícito o header distinto), se ajustaría el gateway/interceptor y la política de sesión |
| S-03 | Los valores monetarios/numéricos se modelan de forma general sin fijar código de moneda en el dominio ni en los contratos internos | Permite reutilizar el modelo y mantener desacoplamiento respecto a representaciones externas | Si el contrato real exigiera moneda explícita por operación, se añadiría como metadato en el transporte/presentación sin contaminar las reglas de negocio |
 
## Decisiones
 
### D-01 Separación en capas (Dominio puro, Aplicación con Ports/Commands/Queries, Infraestructura, Store con Signals/RxJS y UI)
- **Tema:** arquitectura
- **Contexto:** Hay dos flujos con reglas distintas (`account-movements` y `beneficiary-enrollment`), manejo de sesión y errores específicos, además de la necesidad de mantener bajo acoplamiento y facilidad de prueba.
- **Alternativas consideradas:**
  - *Servicios Angular directos con `HttpClient`/simulador y estado en el componente:* rápido al inicio, pero acopla UI y transporte, dificulta pruebas aisladas y mezcla reglas con vista.
  - *Arquitectura en capas con dominio puro, casos de uso por commands/queries, puertos e inyección por tokens:* requiere más archivos y estructura inicial, pero aísla reglas de negocio y facilita cambiar o simular la fuente de datos.
- **Decisión:** Aplicar arquitectura por capas separando dominio puro, casos de uso (commands/queries), adaptadores/simulador, stores reactivos y componentes de UI.
- **Por qué:** Permite probar reglas y flujos sin depender del DOM ni de un backend real, y deja lista la base para extender nuevas pantallas (como detalle de movimiento).
- **Consecuencias y trade-offs:** Mayor cantidad de archivos y boilerplate inicial; a cambio, mejor mantenibilidad, testabilidad y claridad en la sustentación.
- **Dónde se ve:** Estructura de `domain/`, `application/`, `infrastructure/`, `store/` y componentes.
 
### D-02 Concurrencia de búsquedas y control de respuestas tardías
- **Tema:** rendimiento
- **Contexto:** El usuario busca mientras escribe entre 50.000 movimientos y las respuestas pueden llegar fuera de orden o tardar hasta ~900 ms en hora pico.
- **Alternativas consideradas:**
  - *Promesas/suscripciones sueltas que actualizan el estado al resolver:* simple de escribir, pero una búsqueda lenta anterior puede sobrescribir una búsqueda reciente más rápida.
  - *Flujo reactivo con cancelación/descarte de búsquedas obsoletas (`switchMap` / token de secuencia):* cancela o ignora respuestas de consultas superadas.
- **Decisión:** Coordinar las búsquedas en el store descartando respuestas de consultas anteriores cuando se lanza una consulta más reciente.
- **Por qué:** Garantiza que lo mostrado en pantalla siempre corresponda a la intención vigente del usuario.
- **Consecuencias y trade-offs:** Las búsquedas intermedias descartadas no se renderizan; se asume que el usuario quiere el resultado de su consulta más reciente.
- **Dónde se ve:** Store de movimientos (`AccountMovementsStore`).
 
### D-03 Rendimiento con 50.000 registros y prevención de fugas de memoria
- **Tema:** rendimiento
- **Contexto:** El incidente `INC-2291` muestra caídas de pestaña y crecimiento de heap tras 20 cambios de pantalla cuando se retienen instancias, listeners y nodos DOM asociados a páginas grandes de movimientos.
- **Alternativas consideradas:**
  - *Renderizar todos los registros en el DOM o mantener referencias/listeners en closures del componente:* provoca tareas largas, alto consumo de memoria y retención de instancias al navegar.
  - *Recorrido/ventana controlada o paginación eficiente con `track` en `@for` y limpieza explícita de listeners/suscripciones:* limita el trabajo en el DOM y libera recursos al destruir el componente.
- **Decisión:** Renderizar únicamente el subconjunto visible/paginado con `track` estable y asegurar limpieza de recursos y listeners al destruir vistas.
- **Por qué:** Evita bloquear el hilo principal al escribir o desplazarse y mantiene estable la memoria tras múltiples cambios de pantalla.
- **Consecuencias y trade-offs:** Si se usa paginación/ventana en vez de mostrar todo el mes de golpe en el DOM, el usuario navega por páginas/ventanas; se gana fluidez y estabilidad de memoria.
- **Dónde se ve:** Componente y store de movimientos.
 
### D-04 Conservación del borrador en memoria y manejo de sesión (5 min / 30 min / 60 req/min)
- **Tema:** seguridad
- **Contexto:** Los tesoreros alternan pantallas o consultan documentos mientras llenan el formulario y pierden datos si vence la sesión; además, la sesión tiene vencimiento por inactividad (5 min), límite absoluto (30 min) y tope de 60 req/min, con prohibición de guardar datos de clientes/terceros en storage, cookies o consola.
- **Alternativas consideradas:**
  - *Guardar el borrador en `localStorage` o `sessionStorage`:* sobrevive a recargas, pero viola la política de no persistir datos de terceros/clientes en almacenamiento del navegador.
  - *Guardar el borrador en memoria reactiva del store y limpiar/reiniciar estado sensible al vencer o cerrar sesión:* protege los datos en almacenamiento persistente y evita perder progreso al alternar vistas.
- **Decisión:** Mantener el borrador en memoria reactiva sin escribir datos sensibles en `localStorage`, `sessionStorage`, `IndexedDB`, cookies ni `console`, controlando vencimientos y límites de extensión.
- **Por qué:** Cumple la política de seguridad del banco y mejora la experiencia al cambiar de pantalla mientras se diligencia el formulario.
- **Consecuencias y trade-offs:** Si se recarga toda la pestaña o vence definitivamente la sesión, se requiere reautenticación/reinicio controlado; se gana seguridad y cumplimiento estricto.
- **Dónde se ve:** Store de beneficiarios y manejo de sesión.

 
## Lo que dejé fuera y por qué
- *Backend real y despliegue en nube:* fuera del alcance solicitado por el enunciado.
- *Pruebas E2E multi-navegador automatizadas completas:* prioricé la implementación de las partes obligatorias y pruebas focalizadas dentro del límite de 120 minutos.
 
## Si tuviera más tiempo
- Automatizar pruebas E2E de navegador y chequeos automáticos de accesibilidad en el pipeline.
- Refinar aún más las mediciones de rendimiento (tiempos de renderizado, tareas largas y perfilado de heap tras 20+ navegaciones) en los tres navegadores objetivo.
