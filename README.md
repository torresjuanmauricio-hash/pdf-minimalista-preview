# PDF Minimalista

Lector de PDF minimalista en formato PWA. Lee documentos solo en el
dispositivo: ningún PDF se sube a un servidor.

## Funciones (v1)

- Abrir un PDF local y leerlo página a página (PDF.js de Mozilla).
- Página anterior/siguiente, ir a una página, deslizar para cambiar de página.
- Zoom con botones, doble toque y gesto de pinza; ajustar al ancho.
- Modo lectura (botón Aa): el texto se reajusta al ancho de la pantalla,
  justificado a ambos bordes, con tamaño de letra ajustable (A−/A+ o pinza,
  14–34 px, se recuerda). La búsqueda también resalta en este modo.
  En PDF escaneados sin texto, avisa y se lee la página original.
- Buscar texto en todo el documento, con resultados resaltados.
- Recuerda la última página de cada documento.
- Recientes guardados solo en el dispositivo (máximo 5, borrables).
- Tema claro/oscuro automático; en oscuro la página se invierte suave.
- Interfaz en español, inglés, italiano, alemán y portugués,
  según el idioma del dispositivo.
- Instalable en Android y usable sin conexión tras la primera carga.

## Archivos

- `index.html` — toda la app (HTML, CSS y JS).
- `manifest.webmanifest` — instalación PWA.
- `sw.js` — caché sin conexión (versión `pdf-minimalista-v1`).
- `vendor/` — PDF.js 6.5.438 (Apache 2.0, ver `LICENSE-PDFJS.txt`).
  Las fuentes, cmaps y wasm de PDF.js se cargan desde jsDelivr la primera
  vez que un documento los necesita y quedan en caché; no contienen
  ningún dato del documento.
- Iconos PNG 192/512/maskable y Apple touch.

## Publicación

GitHub Pages desde la raíz del repositorio. Antes de publicar una versión
nueva: subir el número de versión visible (v1) y la caché en `sw.js`.
