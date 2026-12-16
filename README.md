# DevQuiz RD

App web de quiz de programación en JavaScript con niveles, examen, juegos rápidos (Contrarreloj y Feed V o F) y progreso guardado en el navegador. Sin backend ni login.

**App en línea:** _pendiente (se publica en la tarea T13)_

## Documentación
- [SPEC](docs/SPEC.md): qué se construye.
- [PLAN](docs/PLAN.md): tareas pequeñas, una rama y un PR por tarea.
- [AGENTS](AGENTS.md): reglas para agentes de IA en este repo.
- [BITACORA](docs/BITACORA.md): registro de cada tarea terminada.

## Metodología
Primero la especificación y el plan, después el código. Cada tarea del plan va en su propia rama y entra a `main` solo por PR, con revisión y merge del dueño. Ninguna tarea se da por terminada sin `npm test` y `npm run build` con su salida registrada en la bitácora.

## Tecnologías
Vite, React, TypeScript y Vitest. Progreso en localStorage. Deploy en Cloudflare Pages.
