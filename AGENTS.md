# AGENTS.md: reglas para cualquier agente de IA en este repo

Contexto del producto en `docs/SPEC.md` y tareas en `docs/PLAN.md`. Responde en español.

## Lo que la IA NO puede hacer
- Leer o mostrar `.env`, contraseñas, tokens o llaves.
- Borrar archivos sin permiso del dueño.
- Hacer push o commit a `main`, ni hacer merge de un PR.
- Instalar o quitar dependencias sin aprobación explícita del dueño.
- Dar una tarea por terminada sin correr `npm test` y `npm run build` y mostrar el resultado.
- Inventar respuestas: cada pregunta se verifica ejecutando el código en Node antes de marcarla como correcta.
- Saltarse el plan o tocar archivos fuera de la tarea actual.

Estos límites se refuerzan en `.claude/settings.json`, pero aplican aunque la herramienta no los bloquee.

## Flujo de trabajo
1. Leer `docs/SPEC.md` y `docs/PLAN.md` antes de empezar y elegir solo la tarea indicada.
2. Una rama por tarea, con el nombre que indica el plan.
3. Commits de una sola línea, en español, sin paréntesis, sin comas, sin tuberías y sin trailers.
4. Abrir un PR a `main` con título igual al commit y cuerpo con resumen corto y lista de archivos.
5. El dueño revisa y hace el merge. El agente no lo hace.

## Bitácora
Al terminar cada tarea, agregar una entrada en `docs/BITACORA.md` con: la tarea, qué hizo, qué límites aplicaron y la salida de las pruebas (`npm test` y `npm run build`).

## Comandos
Usar `git --no-pager`, un comando por llamada y sin encadenar.
