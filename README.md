# Watuy — descargas oficiales

Sitio público de descargas de **Watuy**, by **wifituga**.

- Portal de herramientas: https://wifituga.github.io/
- Web: https://wifituga.github.io/watuy-downloads/
- Release actual: https://github.com/wifituga/watuy-downloads/releases/latest
- Updater: https://wifituga.github.io/watuy-downloads/watuy/latest.json

Los instaladores se publican con su hash SHA-256 y el updater de Tauri requiere una firma válida.

## Cómo está hecha la página

HTML, CSS y JavaScript sin dependencias ni compilación. No hay que editarla al publicar una versión:

- La versión, el enlace al EXE y las novedades salen de `watuy/latest.json`. Ese archivo también lo lee la aplicación para actualizarse: no lo muevas ni cambies su formato.
- El tamaño, las huellas y el enlace al MSI salen de la API de GitHub.
- El comprobador calcula la huella del instalador en el navegador y la compara con todas las versiones publicadas.

La conversación de la portada es inventada. No uses capturas con datos de un caso.

Tipografías: Atkinson Hyperlegible Next y Mono, con licencia SIL Open Font License 1.1.

© 2026 wifituga.
