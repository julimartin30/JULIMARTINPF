# App Android de TRACKME (con widget del calendario)

La app abre la web de TRACKME (`https://julimartin30.github.io/JULIMARTINPF/`) dentro de una app Android y añade el
**widget «Calendario TRACKME»**, que muestra el mes del atleta con sus sesiones coloreadas según su estado
(pendiente, hoy, a medias, cumplida, no hecha), igual que la pestaña Planificación.

- Todo lo que cambie en la web aparece también en la app, sin reinstalarla.
- El APK listo para instalar está en `descargas/trackme.apk` (se descarga desde la web, en «Mi cuenta» del atleta
  o en la pantalla de acceso cuando se abre desde un Android).

## Cómo funciona el widget

1. Cuando un **atleta** inicia sesión dentro de la app, la web le pasa a la parte Android (puente `TrackmeAndroid`):
   - la ruta de su fichero de datos y la llave para descifrarlo (se guardan solo en ese móvil, en el almacenamiento privado de la app);
   - un resumen del calendario ya calculado, para pintarlo al momento.
2. El widget se actualiza solo cada hora (y al salir de la app): descarga el fichero cifrado del atleta, lo descifra en
   el propio móvil (AES-256-GCM, el mismo cifrado que la web) y vuelve a dibujar el mes.
3. Al pulsar el widget se abre la app en el calendario. Al pulsar «Salir» en la app, el widget olvida el acceso.

## Instalarla en un móvil

1. Desde el móvil, abrir la web y descargar la app (o abrir directamente `…/JULIMARTINPF/descargas/trackme.apk`).
2. Abrir el archivo descargado. Android pedirá permitir «instalar apps de este origen» para el navegador: aceptar.
3. Abrir TRACKME e iniciar sesión como atleta.
4. Mantener pulsada la pantalla de inicio → **Widgets** → **TRACKME** → arrastrar «Calendario TRACKME». Se puede redimensionar.

## Compilar una versión nueva

Requisitos: Java 17 o superior y el SDK de Android (plataforma 35 y build-tools 35).

1. Crear `android/local.properties` con `sdk.dir=/ruta/al/android-sdk`.
2. Crear `android/firma.properties` (¡no subirlo al repositorio!):
   ```
   storeFile=/ruta/a/trackme.jks
   storePassword=…
   keyAlias=trackme
   keyPassword=…
   ```
3. Subir `versionCode` (y `versionName`) en `app/build.gradle`.
4. `cd android && ./gradlew assembleRelease`
5. Copiar `app/build/outputs/apk/release/app-release.apk` a `descargas/trackme.apk`.

**Importante:** las actualizaciones tienen que firmarse siempre con la misma clave (`trackme.jks`). Si se pierde,
los atletas tendrían que desinstalar la app y volver a instalarla. Guárdala en un sitio seguro y fuera del repositorio.
