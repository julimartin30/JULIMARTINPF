# TRACKME Fitness · by Julimartin

App de planificación deportiva.

App web (instalable en el móvil) para que un entrenador planifique las sesiones de sus atletas y vea cuánto han cumplido.

- **Entrenador:** ve una tarjeta por atleta (con su foto). Al pulsarla se abre su ficha:
  - **Perfil:** el mismo perfil que ve el atleta (con su evolución debajo), también editable.
  - **Sesiones:** diseña las sesiones de ese atleta: título y ejercicios. Cada ejercicio se pauta por filas: número de series y sus características (rango de repeticiones, p. ej. 8–10, kilos y RIR como medida de intensidad; o kilómetros y zona en la carrera). Para series con otra prescripción, «+ Añadir serie» crea otra fila: p. ej. 3 × 8–10 · 80 kg · RIR 2 + 2 × 5–6 · 90 kg · RIR 1. El atleta ve cada serie por separado. También descansos e indicaciones. Se pueden duplicar o copiar a otro atleta.
  - **Planificación:** objetivos del mes (los fija el entrenador; el atleta los ve en su calendario) y calendario mensual. Pulsando un día se añaden una o varias de las sesiones diseñadas (y se pueden repetir varias semanas). Cada sesión aparece en el día con un color según lo que ha cumplido el atleta; al pulsarla se ve serie a serie lo pautado frente a lo realizado.
  - **Semana:** objetivos de la semana (el atleta los ve en su Microciclo) y la semana del atleta en horizontal, un día por tarjeta: sesiones con su estado, cumplimiento, readiness y ejercicios con la pauta; botón «+ Añadir sesión» en cada día y resumen semanal (sesiones, terminadas, series, km y cumplimiento).
  - **Alimentación:** pautas las kcal diarias con su reparto de macros (proteínas, hidratos y grasas en gramos; la app calcula el % de las kcal y los g/kg con su último peso) e indicaciones. Ves lo que registra el atleta día a día frente a la pauta.
  - **Pasos:** pautas los pasos diarios (con la misma rueda) y ves los que registra el atleta y cuántos días la cumple.

Las pautas de alimentación y pasos se guardan con la fecha desde la que rigen, así queda el historial de cambios.
- **Atleta:** cinco pestañas:
  - **Mi perfil** (se abre al entrar): foto, altura, peso (de la última medición), IMC, edad y deporte; objetivos generales (los fija el entrenador; cada línea, un punto de la lista); y consideraciones (lesiones, alergias, horarios, material…). El atleta edita su foto, datos y consideraciones; los objetivos generales, el entrenador. Debajo, la **evolución** (ver más abajo).
  - **Calendario:** vista mensual con toda su preparación. Arriba, el resumen de hoy: la sesión que le toca, la pauta de alimentación (kcal y macros) y la de pasos, con lo que lleva registrado, más las sesiones que tenga sin registrar de la semana. Pulsando una sesión se abre el registro:
    - Al empezar, indica su **readiness** (0–5, con caritas de colores): cómo de preparado y motivado llega.
    - Cada ejercicio es una tarjeta plegable. Al desplegarla ve la ilustración y anota, por serie, repeticiones, kilos y RIR. Al final pulsa **«Ejercicio completado»**: la tarjeta se pliega con ✓ y se abre la siguiente.
  - **Microciclo:** la semana en horizontal, un día por tarjeta, con el título de cada sesión, la lista de sus ejercicios y su estado. En el móvil se desliza de lado y empieza en el día de hoy.
  - **Alimentación:** su pauta de kcal y macros, y un formulario para apuntar lo que ha comido cada día (kcal y, si quiere, macros), con la gráfica de los últimos días frente a la pauta.
  - **Pasos:** su pauta de pasos y una rueda para apuntar los pasos de cada día (girar a la derecha suma 100 por muesca, a la izquierda resta; una vuelta son 6.000; también hay botones de ±100 y ±1.000). Parte de los últimos pasos registrados o de la pauta. Con la gráfica frente a la pauta.
  - **Evolución** (dentro de Mi perfil): cuatro tarjetas cuadradas con una gráfica pequeña y un resumen (por ejemplo «Peso 76,5 kg (−2,5 %)»): peso corporal, volumen de entrenamiento por grupo muscular, kilómetros según su intensidad (zonas Z1–Z5) y suma de 6 pliegues cutáneos. Al pulsar una tarjeta se abre el detalle: gráfica completa, tabla de datos y, en peso y pliegues, la lista de mediciones para editarlas. El atleta y el entrenador pueden añadir mediciones de peso y pliegues.
    - En peso y pliegues, el porcentaje compara la última medición con la primera del periodo elegido. En volumen y kilómetros, la última semana completa con la anterior.
- **Cada ejercicio lleva una ilustración animada** que muestra el movimiento, además de los pasos para hacerlo y los errores a evitar. El catálogo tiene **231 ejercicios** organizados por zona muscular (pectoral, espalda, hombro, trapecio, bíceps, tríceps, antebrazo, abdomen, glúteos, cuádriceps, isquiosurales, gemelos, aductores, potencia y carrera), y el entrenador puede crear los suyos (reutilizando un dibujo, con una foto o con un enlace a vídeo).
  - 207 de ellos son los ejercicios indexados de la *Guía de ejercicios para hipertrofia* (Sergio M. Coach, 2021): de la guía se toman solo el nombre y la zona muscular. Las explicaciones están escritas para esta app por patrón de movimiento (con notas según material y variante) y la ilustración muestra el patrón, por lo que es orientativa.

Si se edita una sesión diseñada, se actualizan también los días en que estaba programada y que el atleta aún no ha registrado. Las ya registradas no cambian.

Funciona entera en **GitHub Pages**: no hace falta servidor ni base de datos. Los datos se guardan **cifrados** en el propio repositorio.

**Pantalla de inicio:** antes de entrar aparece la pista del logo con un corredor dando vueltas. Al deslizar hacia abajo aparece el lema «REPEAT IT, CONSISTENTLY.» y, al seguir, las cajas de usuario y contraseña (también hay un botón «Ir al acceso»). Con «reducir movimiento» activado en el móvil se muestra todo estático.

**App Android con widget:** los atletas con Android pueden instalar la app de TRACKME (`descargas/trackme.apk`, enlace en «Mi cuenta» y en la pantalla de acceso desde un Android) y añadir el widget «Calendario TRACKME», que muestra su mes con las sesiones de cada día. Detalles en `android/README.md`.

## Cómo se calcula el cumplimiento

Cada serie pautada vale de 0 a 100 %:

- Repeticiones: hechas ÷ pautadas (con rango, ÷ el mínimo del rango; máximo 100 %). El RIR no cuenta para el porcentaje: el entrenador lo ve serie a serie.
- Kilos (si se pautaron): usados ÷ pautados (máximo 100 %).
- Se multiplican: 10 repeticiones de 10 con 60 de 60 kg = 100 %; 7 de 10 con 60 kg = 70 %; 10 de 10 con 50 de 60 kg = 83 %.

- Carrera: kilómetros hechos ÷ pautados (máximo 100 %).

El cumplimiento de la sesión es la media de sus series. El del atleta, la media de las sesiones de las últimas 4 semanas que ya han pasado (una sesión vencida sin registrar cuenta como 0 %).

## Publicarla (una sola vez)

1. Este repositorio tiene que ser **público** para usar GitHub Pages gratis (los datos van cifrados).
2. En GitHub: **Settings → Pages**, «Branch» `main` y carpeta `/ (root)`, y **Save**.
3. En uno o dos minutos la app estará en `https://TU-USUARIO.github.io/NOMBRE-DEL-REPO/`.

## Primeros pasos

1. Abre la app y pulsa **«Crear cuenta de entrenador»**. Al principio todo se guarda solo en ese dispositivo (modo prueba): sirve para probarla.
2. Para que los atletas entren desde su móvil, conéctala con GitHub en **Ajustes → Conexión con GitHub**:
   - Crea una clave en GitHub: tu foto → **Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token**.
   - **Repository access:** «Only select repositories» y elige este repositorio.
   - **Permissions → Contents:** «Read and write». Nada más.
   - Pégala en Ajustes y pulsa **«Comprobar y activar»**. Tus datos se suben al repositorio (carpeta `data/`).
3. Da de alta a cada atleta (**Atletas → Añadir atleta**) y envíale el usuario y la contraseña que aparecen (botón «Copiar»).
4. En su ficha, diseña sus sesiones (**Sesiones → Diseñar sesión**) y colócalas en el calendario (**Planificación**).

Cada cambio queda guardado como un commit en el repositorio, así que el historial de Git sirve también de copia de seguridad. En **Ajustes** puedes además descargar una copia de todo.

## Sin cobertura

Una vez abierta con conexión, la app se abre sin internet. Si el atleta registra sin cobertura, lo guarda en el móvil y lo envía solo al recuperar la conexión.

## Seguridad: qué protege y qué no

- Cada atleta tiene su propio fichero cifrado (AES-256-GCM) con una clave que solo se abre con su contraseña (PBKDF2-SHA256). Un atleta no puede leer los datos de otro.
- El entrenador guarda la clave de cada atleta dentro de su propio fichero cifrado: puede ver y planificar a todos sin conocer sus contraseñas, y darles una nueva si la olvidan.
- Si el entrenador olvida su contraseña, no se pueden recuperar los datos.
- La clave de GitHub viaja cifrada dentro del fichero de cada atleta (su app la necesita para guardar). Alguien con usuario de atleta y conocimientos técnicos podría extraerla: solo da acceso a este repositorio, y el historial de Git permite deshacer cualquier cambio. Si sospechas que se ha filtrado, bórrala en GitHub, crea otra y pégala en Ajustes.
- Todo se comprueba en el navegador: es adecuada para planificación deportiva, no para datos de alto riesgo.

## Estructura

```
index.html            La app (entrenador y atleta)
js/app.js             Pantallas
js/datos.js           Ficheros cifrados, sincronización, cola sin conexión y cálculo del cumplimiento
js/figuras.js         Ilustraciones animadas y catálogo de ejercicios (pasos y claves)
js/catalogo-guia.js   Catálogo ampliado (ejercicios de la guía de hipertrofia) y explicaciones por patrón
js/graficas.js        Gráficas de evolución (SVG, sin librerías)
js/rueda.js           Rueda giratoria para elegir los pasos
js/cripto.js          Cifrado
js/github.js          Lectura y escritura en el repositorio (API de GitHub)
js/util.js            Utilidades de interfaz
assets/               Logotipo (pista), iconos y tipografía Archivo (licencia SIL OFL, en assets/fuentes/OFL.txt)
css/estilos.css       Estilos
data/                 Datos cifrados (los crea la app)
sw.js, manifest.webmanifest   Uso sin conexión e instalación en el móvil
android/              App Android (abre la web) con el widget del calendario
descargas/trackme.apk APK firmado para instalar en Android
```

### Añadir ejercicios al catálogo

En `js/figuras.js`, cada ejercicio define dos o más posturas de una figura vista de lado; la animación pasa de una a otra. Las posturas se describen con la posición de la cadera, el ángulo del tronco y la posición de manos y tobillos (las rodillas y los codos se calculan solos).
