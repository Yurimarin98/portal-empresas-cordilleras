# Guía de extensión — Agregar la pantalla "Detalle del movimiento"

Esta guía muestra cómo un desarrollador junior puede incorporar la pantalla **Detalle del movimiento** respetando la arquitectura por capas del proyecto.

## 1. Dominio (`domain/`)
- Reutiliza o extiende el modelo `AccountMovement` (sin importar `@angular/*` ni `rxjs`).
- Si necesitas un error específico de consulta por ID, crea una clase heredando del error base del dominio con su acción de recuperación (`RETRY`, `RELOGIN`, etc.).
- Añade el método de lectura por identificador en el puerto `AccountMovementRepository` (o en un puerto dedicado de detalle).

## 2. Aplicación (`application/`)
- Crea `GetMovementDetailQuery` (con `accountNumber` y `movementId`).
- Crea `GetMovementDetailUseCaseImpl` que reciba el puerto por constructor y devuelva el detalle del movimiento.

## 3. Infraestructura (`infrastructure/`)
- Implementa la consulta en el adaptador/simulador manteniendo las mismas reglas de error (`401`, `429`, `503`) y sin modificar `description`.
- Registra el `InjectionToken` / provider correspondiente en el módulo/proveedor de la feature.

## 4. Store (`store/`)
- Agrega señales para `selectedMovement`, `isLoadingDetail` y `detailError`.
- Expón un método `loadMovementDetail(movementId: string)` usando `defer(() => from(...))` y `switchMap` para evitar respuestas cruzadas si el usuario cambia rápido de movimiento.
- Nunca guardes el detalle en `localStorage`, `sessionStorage`, `IndexedDB`, cookies ni `console`.

## 5. Presentación (`ui/`)
- Crea un componente standalone con `ChangeDetectionStrategy.OnPush`.
- Muestra fecha contable, fecha/hora UTC, descripción exacta, referencia, naturaleza y valor con signo (`+` / `-`), además de estados de carga, no encontrado y error con acción clara.
- Asegúrate de cumplir accesibilidad (**WCAG 2.2 AA**): etiquetas semánticas, foco visible, navegación por teclado y regiones `aria-live` para estados dinámicos.
