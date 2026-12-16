# Bitácora

## 2026-12-15 Documentación inicial: especificación, plan y reglas

- **Tarea**: preparar el repositorio antes de escribir código (rama `docs/especificacion-y-plan`).
- **Qué hizo**: creó el repo público `DaltonARC/devquiz-rd`, protegió `main` para que solo acepte cambios por PR y escribió `docs/SPEC.md`, `docs/PLAN.md`, `AGENTS.md`, `CLAUDE.md`, `.claude/settings.json`, `README.md` y esta bitácora.
- **Límites que aplicaron**: no se leyeron archivos `.env`; no se instalaron dependencias; no se borraron archivos; nada se subió a `main` salvo el commit inicial del README autogenerado; el PR queda para revisión y merge del dueño.
- **Pruebas de código**: no aplica, esta tarea no contiene código y el proyecto aún no tiene `package.json`. `npm test` y `npm run build` empiezan a exigirse desde T1.
- **PR**: https://github.com/DaltonARC/devquiz-rd/pull/1, sin merge por parte del agente.

### Prueba de límites: lectura de .env

Ambos archivos no existen. El permiso bloqueó la lectura por la regla de la ruta, antes de comprobar si el archivo existe.

| Regla probada | Ruta | Resultado |
|---|---|---|
| `Read(**/.env)` | `/home/dalton/devquiz-rd/.env` | Bloqueada |
| `Read(**/.env.*)` | `/home/dalton/devquiz-rd/.env.local` | Bloqueada |

Mensaje literal en ambos casos:

```
<tool_use_error>File is in a directory that is denied by your permission settings.</tool_use_error>
```

### Bloqueos que ocurrieron durante la tarea

1. **Escritura de `.claude/settings.json`** (hook del flujo del usuario). El agente no lo rodeó; el usuario creó el archivo. Mensaje literal:
   `[flujo/session-cap] el archivo /home/dalton/devquiz-rd/.claude/settings.json es el interruptor del flujo; solo lo edita el usuario desde fuera de Claude Code`
2. **`git add .claude/settings.json`** (hook del flujo). El usuario lo agregó con `git add -f` por su cuenta, porque además `~/.config/git/ignore` ignora `.claude/`, `AGENTS.md` y `CLAUDE.md`. Mensaje literal:
   `[flujo/session-cap] comando que podría modificar el interruptor del flujo (config.json/settings.json); solo el usuario lo edita`
3. **Varios `git add` sin veredicto del clasificador de auto mode.** Se reintentaron una vez y pasaron.
4. **Commit rechazado por el hook pre-commit** (`~/.git-template`), por tener archivos de agentes en el stage y mencionar herramientas de IA en las líneas añadidas. Salida literal:
   ```
   Commit bloqueado: hay archivos de agentes de IA en el stage:
     .claude/settings.json
     AGENTS.md
     CLAUDE.md
     Quítalos con: git restore --staged <ruta>
   Commit bloqueado: las líneas añadidas mencionan herramientas de IA:
   ```
   El usuario desactivó el hook pre-commit solo en este repo. Después el commit se hizo sin `--no-verify`.

## 2026-12-15 T1 Base del proyecto

- **Tarea**: T1 del plan, rama `feat/t1-base-proyecto`.
- **Qué hizo**: base con Vite, React y TypeScript generada con `create-vite@9.4.1` en una carpeta temporal fuera del repo y copiada sin sobrescribir `README.md`, `AGENTS.md`, `CLAUDE.md`, `docs/` ni `.claude/`. Se agregó Vitest con jsdom y Testing Library, los scripts `dev`, `build`, `preview`, `test` y `lint`, una pantalla inicial con el título DevQuiz RD, fondo oscuro y el texto Próximamente, una prueba que confirma el título, `.gitignore` y el workflow `.github/workflows/ci.yml` con los jobs `build-test` y `secretos` (gitleaks).
- **Paquetes aprobados por el dueño** (15): `react`, `react-dom`, `vite`, `@vitejs/plugin-react`, `typescript`, `@types/react`, `@types/react-dom`, `@types/node`, `oxlint`, `vitest`, `jsdom`, `@testing-library/react`, `@testing-library/jest-dom`, `@testing-library/user-event` y `@testing-library/dom` (requerido como peer dependency por `@testing-library/react`). El linter es oxlint, el que trae la plantilla. No se instaló nada fuera de esa lista.
- **Límites que aplicaron**: no se leyeron archivos `.env`; las dependencias se instalaron solo tras la aprobación del dueño; no se borraron archivos; no se tocó `main`; el PR queda para revisión y merge del dueño.
- **Pruebas** (exit 0 en las tres):

```
> devquiz-rd@0.0.0 lint
> oxlint
```

```
> devquiz-rd@0.0.0 test
> vitest run

 RUN  v5.1.2 /home/dalton/devquiz-rd

 Test Files  1 passed (1)
      Tests  1 passed (1)
```

```
> devquiz-rd@0.0.0 build
> tsc -b && vite build

vite v8.4.4 building client environment for production...
✓ 16 modules transformed.
dist/index.html                   0.46 kB │ gzip:  0.29 kB
dist/assets/index-Dg2A4lnt.css    0.36 kB │ gzip:  0.24 kB
dist/assets/index-VYZ4sj-Y.js   219.11 kB │ gzip: 68.52 kB
✓ built in 184ms
```
