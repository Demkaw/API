## Prompt 1
- **Prompt:** Revisar y corregir por qué la página se quedaba sin mostrar personajes y no cambiaba al escribir en el buscador.
- **Respuesta obtenida:** Se diagnosticó que el fallo ocurría porque `js/app.js` no cargaba o detenía su ejecución antes de llamar a `loadCharacters()`, y se proporcionaron pasos de revisión en DevTools junto con el código completo de `js/app.js` para obtener la lista, buscar por nombre, paginar, usar caché en `Map` y manejar estados de carga, error y sin resultados.
- **Qué cambié:** Verifiqué la ruta de `js/app.js` y actualicé el código del script para asegurar la carga inicial, la búsqueda por nombre y la actualización correcta de la interfaz.
- **Cómo lo comprobé:** Recargué la página en el navegador, escribí nombres en el buscador y comprobé que se cargaran las tarjetas de personajes, se actualizara la paginación y no quedaran errores en la consola.

## Prompt 2
- **Prompt:** ¿Cómo puedo corregir ese error? (adjuntando captura del error de consola por MIME type `text/html` al cargar `css/styles.css` desde `127.0.0.1:5500`)[cite: 5]
- **Respuesta obtenida:** Se explicó que el error ocurre cuando el servidor local no encuentra `css/styles.css` en esa ruta y responde con una página HTML de error (`text/html`), y se dieron pasos para verificar la ubicación/nombre del archivo, abrir la carpeta correcta en el servidor y revisar `<link rel="stylesheet" href="css/styles.css" />` en `index.html`[cite: 5].
- **Qué cambié:** Verifiqué la carpeta del proyecto, la ruta del archivo `css/styles.css` y el enlace en `index.html` para que el servidor sirviera el CSS correctamente.
- **Cómo lo comprobé:** Recargué la página en el navegador y revisé la pestaña **Console** de DevTools para confirmar que el error de MIME type en `css/styles.css` desapareciera[cite: 5].

## Prompt 3
- **Prompt:** Incluir los estilos CSS (`css/styles.css`) para la página con Bulma.
- **Respuesta obtenida:** Se proporcionó el código de `css/styles.css` con estilos para las tarjetas (`artwork-card` / `character-card`), proporción de imágenes, animación de carga (`.loader`) y modal de detalle.
- **Qué cambié:** Guardé el archivo en `css/styles.css` dentro de la carpeta del proyecto y ajusté los selectores o detalles visuales según lo que necesité.
- **Cómo lo comprobé:** Verifiqué que el archivo cargara sin errores en la consola de DevTools y revisé visualmente el hover de las tarjetas, el indicador de carga y el modal en vista de escritorio y móvil.

## Prompt 4
- **Prompt:** ¿Cómo consulto lo del error de red?
- **Respuesta obtenida:** Se explicaron los pasos para activar el modo **Offline** en la pestaña **Network** (o **Red**) de las DevTools del navegador, disparar una petición no almacenada en caché (por ejemplo, buscando un nombre nuevo o cambiando de página), comprobar la notificación de error en la interfaz y regresar la conexión a **No throttling** / **Sin limitación** al terminar.
- **Qué cambié:** No requerí modificar el código de `app.js`, ya que el manejo de errores con `try/catch` y `.notification.is-danger` ya estaba implementado; únicamente apliqué la prueba en el navegador y guardé la captura correspondiente.
- **Cómo lo comprobé:** Abrí DevTools (`F12`), seleccioné **Offline** en **Network**, busqué un término sin consultar previamente y verifiqué tanto la petición fallida en rojo como el mensaje de error visible en pantalla antes de restaurar la red.
