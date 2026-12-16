# PLAN: DevQuiz RD

Una tarea = una rama = un PR a main. Ninguna tarea se da por terminada sin `npm test` y `npm run build` con su salida pegada en el PR y en `docs/BITACORA.md`. Las pruebas citadas son las que confirman el criterio.

1. **T1 Base del proyecto** (`feat/base-proyecto`)
   - Vite, React, TypeScript y Vitest. La instalación de dependencias requiere mi aprobación explícita.
   - Terminado: `npm run dev` abre la app vacía, `npm test` y `npm run build` terminan con código 0.
   - Pruebas: una prueba de humo de Vitest que renderiza el componente raíz.

2. **T2 Sistema de diseño y componentes base** (`feat/sistema-diseno`)
   - Tokens de color y tipografía, Button con sombra sólida que se hunde, Card, Badge de nivel, bloque de código con JetBrains Mono.
   - Terminado: cada componente existe con los tres colores de nivel y estados normal, presionado y deshabilitado.
   - Pruebas: render de cada componente y que cada opción de respuesta muestra su letra.

3. **T3 Banco de 20 preguntas** (`feat/banco-preguntas`)
   - 7 Básico, 7 Intermedio, 6 Avanzado, con explicación. Cada respuesta se verifica ejecutando el código en Node.
   - Terminado: el validador acepta el banco completo y la salida de Node coincide con la opción marcada.
   - Pruebas: conteo por nivel, 4 opciones, una sola correcta, explicación no vacía, ids únicos.

4. **T4 Almacenamiento y progreso** (`feat/almacenamiento`)
   - Clave `devquiz:v1` con `version`; lectura, escritura y reinicio.
   - Terminado: datos dañados o ausentes producen un estado inicial limpio sin lanzar errores.
   - Pruebas: guardar y leer, JSON inválido, versión desconocida, reinicio.

5. **T5 Mapa de niveles con desbloqueo** (`feat/mapa-niveles`)
   - Terminado: Básico abierto; Intermedio y Avanzado con candado y vista borrosa hasta aprobar con 70 o más el examen anterior.
   - Pruebas: regla de desbloqueo con notas 69, 70 y 100.

6. **T6 Modo práctica** (`feat/practica`)
   - Puntos por multiplicador de nivel, combo x2 y x3, reinicio por fallo, pregunta dorada con 10 %.
   - Terminado: los puntos coinciden con la tabla de SPEC.
   - Pruebas: función de puntos con casos de combo y nivel; dorada con aleatorio inyectado.

7. **T7 Examen** (`feat/examen`)
   - Orden aleatorio, temporizador por nivel (8, 10 y 12 min), entrega solo al acabar el tiempo, nota de 0 a 100.
   - Terminado: al llegar el tiempo a cero se entrega solo y se calcula la nota.
   - Pruebas: cálculo de nota y temporizador con reloj simulado de Vitest.

8. **T8 Pantalla de resultado** (`feat/resultado`)
   - Nota, mensaje de cuánto faltó para aprobar, explicación de cada pregunta con ícono ✓ o ✗.
   - Terminado: cada pregunta muestra su respuesta, la correcta y la explicación.
   - Pruebas: render con aprobado y no aprobado; el mensaje usa la diferencia exacta.

9. **T9 Contrarreloj** (`feat/contrarreloj`)
   - 60 s, 15 s por pregunta, solo niveles desbloqueados, puntos `floor((1 - (t/15)/2) * 100)`.
   - Terminado: puntos de 100 a 50 según el tiempo usado; récord guardado.
   - Pruebas: fórmula en 0, 7.5 y 15 s; el banco usado respeta los niveles desbloqueados.

10. **T10 Feed V o F** (`feat/feed-vf`)
    - Afirmaciones a pantalla completa, siguiente por deslizamiento hacia arriba o botón, 10 puntos más combo.
    - Terminado: ambas formas de avanzar funcionan y el combo se aplica.
    - Pruebas: lógica de puntos y avance; evento de deslizamiento simulado.

11. **T11 Racha, reto del día, rangos y confeti** (`feat/motivacion`)
    - Terminado: la racha sube un día a la vez, el reto cambia con la fecha, el rango sigue los umbrales 0, 500, 1500 y 3000 y el confeti aparece solo al subir de rango.
    - Pruebas: racha con fechas simuladas, reto determinista por fecha, umbrales de rango en los bordes.

12. **T12 Accesibilidad y responsive** (`feat/accesibilidad`)
    - Terminado: navegación por teclado completa, contraste suficiente, letra e ícono además del color, sin texto blanco sobre amarillo, usable desde 360 px de ancho.
    - Pruebas: pruebas de roles y etiquetas con Testing Library y revisión manual documentada.

13. **T13 Deploy en Cloudflare Pages** (`chore/deploy`)
    - Terminado: la URL pública carga la app y el enlace queda en README.
    - Pruebas: `npm run build` con código 0 y verificación manual de la URL.

14. **T14 README final y evidencias** (`docs/readme-final`)
    - Terminado: README con instalación, uso, tecnologías, enlace en línea y capturas; BITACORA completa.
    - Pruebas: `npm test` y `npm run build` con código 0 y enlaces del README comprobados.
