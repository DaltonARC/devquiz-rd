# SPEC: DevQuiz RD

**Qué es.** App web de quiz de programación en JavaScript con niveles, examen, juegos rápidos y progreso guardado en el navegador. Inspirada en Duolingo, Brilliant, Codewars, Kahoot, Sololearn y el feed de TikTok. Fuera de alcance: login, backend y ranking global.

## Pantallas
- **Inicio**: mapa vertical de 3 niveles con candado y vista borrosa del nivel bloqueado.
- **Práctica**, **Examen**, **Resultado** (nota y explicación de cada pregunta).
- **Juegos**: Contrarreloj y Feed V o F.
- **Progreso**: rango, racha, récords y botón para reiniciar el progreso.

## Preguntas
20 en total: Básico 7, Intermedio 7, Avanzado 6. Todas de análisis (predecir la salida, encontrar el error, completar código o comparar soluciones). Prohibidas las de definición. Cada una: 4 opciones, una sola correcta y una explicación.

## Niveles y examen
- Básico abierto. Cada nivel se desbloquea al aprobar el examen del anterior con 70 o más.
- Examen: preguntas del nivel en orden aleatorio. Tiempo: Básico 8 min, Intermedio 10, Avanzado 12. Se entrega solo al acabar el tiempo. Nota de 0 a 100.

## Puntos
- **Práctica**: 10 por acierto por multiplicador de nivel (Básico 1, Intermedio 2, Avanzado 3). Combo x2 con 3 aciertos seguidos y x3 con 5; un fallo reinicia el combo. Pregunta dorada al azar (10 % de probabilidad) que duplica los puntos.
- **Contrarreloj**: 60 s, preguntas de los niveles desbloqueados, 15 s por pregunta. Puntos por acierto: `floor((1 - (t/15)/2) * 100)`, con t = segundos usados (de 100 a 50 puntos).
- **Feed V o F**: afirmaciones de verdadero o falso sobre código, a pantalla completa. Siguiente deslizando hacia arriba o con un botón. 10 puntos más combo.

## Motivación
Racha diaria, reto del día elegido según la fecha, récord personal con botón Otra vez, mensaje de cuánto faltó para aprobar, confeti al subir de rango. Rangos por puntos totales: Trainee 0, Junior 500, Semi-Senior 1500, Senior 3000.

**Regla ética**: motivar a practicar sin culpa. Sin mensajes que avergüencen, sin presión engañosa y sin perder progreso como castigo.

## Diseño
Modo oscuro tipo editor. Verde correcto, rojo error, ámbar puntos y racha. Básico verde, Intermedio azul, Avanzado morado. Botones con sombra sólida que se hunde al presionar. Código en JetBrains Mono. El color nunca es la única señal: cada opción lleva letra y cada resultado un ícono ✓ o ✗. Nada de texto blanco sobre amarillo.

## Datos
Una sola clave de localStorage, `devquiz:v1`, con campo `version`. Si los datos están dañados, la app arranca limpia sin romperse.

## Stack
Vite, React, TypeScript y Vitest. Deploy en Cloudflare Pages.
