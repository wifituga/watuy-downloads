# Watuy: descargas y actualizaciones

La página de **Watuy** está en https://nonebyte.com/watuy/ y se edita en el repositorio [nonebyte](https://github.com/wifituga/nonebyte), carpeta `watuy/`. La dirección anterior, https://wifituga.github.io/watuy-downloads/, redirige ahí.

Este repositorio sigue en uso. No lo renombres, no lo borres ni le pongas un dominio propio:

- **Instaladores:** se publican en [Releases](https://github.com/wifituga/watuy-downloads/releases), con su huella SHA-256.
- **`watuy/latest.json`:** los Watuy ya instalados lo leen en `https://wifituga.github.io/watuy-downloads/watuy/latest.json` para actualizarse, y exigen una firma válida. No lo muevas ni cambies su formato.
- **`watuy/publicada.json`:** si una versión se publica a mano, sin la firma del updater, sus datos van aquí, con el mismo formato y sin `signature`. La página muestra la más nueva de los dos archivos, así que no hay que borrarlo después.

© 2026 wifituga.
