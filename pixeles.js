// Las franjas entre secciones: el bloque de arriba se deshace en píxeles sobre
// el de abajo, y se va vaciando al bajar por la página.
(() => {
  const COLOR = { naranja: "#ff5226", ciruela: "#260b3a", lila: "#c8b4ff", papel: "#f3f0fa" };
  const FILAS = 6;
  const quieto = matchMedia("(prefers-reduced-motion: reduce)");
  const azar = (n) => {
    const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
    return s - Math.floor(s);
  };
  const pintar = (c) => {
    const d = Math.min(devicePixelRatio || 1, 2);
    const w = (c.width = Math.round(c.clientWidth * d));
    const h = (c.height = Math.round(c.clientHeight * d));
    const t = h / FILAS;
    const g = c.getContext("2d");
    g.fillStyle = COLOR[c.dataset.color];
    g.fillRect(0, 0, w, Math.round(t));
    const y = c.getBoundingClientRect().top / innerHeight;
    const lleno = quieto.matches ? 0.75 : Math.max(0.35, Math.min(1.15, 0.25 + y));
    for (let f = 1; f < FILAS; f++)
      for (let x = 0; x * t < w; x++) {
        if (azar(x * 31 + f * 977) >= lleno * (1 - f / FILAS) ** 0.8) continue;
        const x0 = Math.round(x * t);
        const y0 = Math.round(f * t);
        g.fillRect(x0, y0, Math.round((x + 1) * t) - x0, Math.round((f + 1) * t) - y0);
      }
  };
  const franjas = [...document.querySelectorAll(".borde")];
  let pedido = false;
  const refrescar = () => {
    if (pedido) return;
    pedido = true;
    requestAnimationFrame(() => {
      pedido = false;
      for (const c of franjas) {
        const b = c.getBoundingClientRect();
        if (b.bottom > -50 && b.top < innerHeight + 50) pintar(c);
      }
    });
  };
  addEventListener("scroll", refrescar, { passive: true });
  addEventListener("resize", refrescar);
  refrescar();
})();
