(() => {
'use strict';
const TEL = '51979048251';
// Pon tus fotos en static/images/servicios/ con estos nombres
const FOTOS = { bcp: 'agente.jpg', agua: 'recibos.jpg', delivery: 'delivery.jpg', emergencia: 'emergencia.jpg', ofertas: 'ofertas.jpg' };
// Vehículos: emoji, o la ruta de un GIF/WebP con fondo transparente
const VEHICULOS = { bcp: '🛵', agua: '🚤', delivery: '🛵', emergencia: '🚑', ofertas: '✈️' };

const css = document.createElement('style');
css.textContent = `
.bf-card{position:relative!important;overflow:visible!important}
.bf-card{outline:3px solid #39ff1480;box-shadow:0 0 12px #39ff1466}
#bf-capa{position:fixed;left:0;top:0;pointer-events:none;z-index:900}
.bf-foto{display:block;width:100%;height:150px;object-fit:cover;border-radius:10px;margin-bottom:12px}
.bf-extra{font-size:1.25rem!important;line-height:1.6}
.bf-btn{display:inline-block;border:0;border-radius:999px;padding:10px 16px;margin:6px 6px 0 0;color:#fff;font:700 15px system-ui;cursor:pointer;text-decoration:none}
.bf-wa{background:#128c4a}.bf-tg{background:#1c7fc0}.bf-az{background:#071d34}
#bf-panel{position:fixed;inset:auto 0 0 0;max-width:460px;max-height:80vh;overflow:auto;margin:auto;background:#fff;color:#071d34;padding:20px;border-radius:18px 18px 0 0;box-shadow:0 -8px 40px #0006;z-index:9999}
#bf-panel input{box-sizing:border-box;width:100%;padding:10px;margin:5px 0;font-size:16px}
#bf-panel li{margin:8px 0}
.bf-pedido-item{
  display:flex;
  flex-wrap:wrap;
  align-items:center;
  gap:9px;
  padding:12px;
  border:1px solid #c2f36b45;
  border-radius:12px;
  background:#101e2b;
}
.bf-pedido-detalle{
  flex:1 1 100%;
  color:#fff;
  font-weight:700;
}
.bf-corazones{
  display:inline-flex;
  flex-wrap:wrap;
  gap:3px;
  color:#ff1744;
  font-size:19px;
  filter:drop-shadow(0 0 5px #ff1744);
  animation:bf-latido .9s ease-in-out infinite alternate;
}
.bf-agregar-uno{
  background:linear-gradient(135deg,#d7193f,#ff1744);
  border:1px solid #ff8799;
  box-shadow:0 0 12px #ff174455;
}
.bf-agregar-uno:hover{
  transform:scale(1.09);
  box-shadow:0 0 20px #ff1744aa;
}
.bf-quitar-uno{
  background:linear-gradient(135deg,#0879bc,#00b8e6);
}
@keyframes bf-latido{
  from{transform:scale(1)}
  to{transform:scale(1.08)}
}
@media(prefers-reduced-motion:reduce){
  .bf-corazones{animation:none}
}`;
document.head.append(css);

const el = (tag, props = {}) => Object.assign(document.createElement(tag), props);

/* ---------- Tarjetas de servicios ---------- */
const titulos = [...document.querySelectorAll('h3')];
const claves = { bcp: /agente bcp/i, agua: /agua, luz/i, delivery: /^delivery/i, farmacia: /atención farmac/i, emergencia: /emergencias/i, ofertas: /ofertas del mes/i, extra: /también encuentras/i };
const h = {};
for (const k in claves) h[k] = titulos.find(t => claves[k].test(t.textContent.trim()));
const todos = Object.values(h).filter(Boolean);
const tarjeta = t => {
  let n = t;
  while (n.parentElement && todos.filter(x => n.parentElement.contains(x)).length === 1) n = n.parentElement;
  return n;
};
const cards = {};
for (const k in h) if (h[k]) cards[k] = tarjeta(h[k]);

const cambiar = (card, patron, texto) => {
  if (!card) return;
  const n = [...card.querySelectorAll('*')].find(e => !e.children.length && patron.test(e.textContent));
  if (n) n.textContent = texto;
};
cambiar(cards.bcp, /operaciones y pagos$/i, 'Agente BCP · Yape · Plin');
cambiar(cards.bcp, /en la botica/i, 'Realiza tus pagos y operaciones de forma rápida y segura.');
cambiar(cards.agua, /pagos de servicios/i, 'Tus recibos al día');
cards.farmacia?.remove();
cards.extra?.querySelectorAll('p').forEach(p => p.classList.add('bf-extra'));

/* ---------- Bordes: neón, vehículos y estelas por vuelta ---------- */
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
const colores = ['#ff004c', '#ff9500', '#ffe600', '#39ff14', '#00cfff', '#8a2bff'];
const pistas = [], vistas = new Set();
const ojo = new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? vistas.add(e.target.bf) : vistas.delete(e.target.bf)));

function animar(card, v) {
  if (!card || card.bf) return;
  card.classList.add('bf-card');
  let img = null;
  if (v.includes('/')) { img = new Image(); img.src = v; }
  card.bf = { card, v, img, humo: [], desfase: pistas.length * .23 };
  pistas.push(card.bf);
  ojo.observe(card);
}

// Una sola capa sobre toda la página: nada recorta ni tapa los vehículos
const capa = el('canvas', { id: 'bf-capa' });
capa.setAttribute('aria-hidden', 'true');
document.body.append(capa);
const g = capa.getContext('2d');

Object.keys(VEHICULOS).forEach(k => {
  const card = cards[k];
  if (!card) return;
  const foto = el('img', { className: 'bf-foto', src: '/static/images/servicios/' + FOTOS[k], alt: '' });
  foto.onerror = () => foto.remove();
  card.prepend(foto);
  animar(card, VEHICULOS[k]);
});

// Categorías, productos y fotos de la botica
const porTema = [[/medicamentos/i, '🚑'], [/perfumer|cosm/i, '🦋'], [/cuidado/i, '🚤'], [/suplementos/i, '🏃'], [/accesorios/i, '🚚'], [/bebidas/i, '🚲']];
const tema = n => (porTema.find(t => t[0].test(n.textContent)) || [0, '🛵'])[1];
document.querySelectorAll('a[href="#catalogo"]').forEach(a => animar(a, tema(a)));
document.querySelectorAll('img[src*="biofarma-"]').forEach(i => animar(i.closest('figure') || i.parentElement, '🛵'));

/* ---------- Tarjetas de producto: cohetes y estación espacial ---------- */
function escanear() {
  // nombre del producto: conserva moto, ambulancia, etc.
  document.querySelectorAll('button,a').forEach(x => {
    if (!/^(consultar|agregar al pedido)$/i.test(x.textContent.trim())) return;
    let n = x;
    while (n && !n.querySelector('h3')) n = n.parentElement;
    if (n) animar(n, tema(n));
  });
  // imagen del producto: cohetes y estación espacial
  document.querySelectorAll('#catalogo img').forEach(img => {
    if (img.bf) return;
    animar(img, '');
    img.classList.remove('bf-card');
    img.style.outline = '3px solid #39ff1480';
    img.bf.nave = true;
  });
}
escanear();
setInterval(escanear, 1500); // productos que aparecen al filtrar

const caja = (color, x, y, w, h) => { g.fillStyle = color; g.fillRect(x, y, w, h); };
const poli = (color, ...p) => { g.fillStyle = color; g.beginPath(); p.forEach(q => g.lineTo(...q)); g.fill(); };

function cohete(usa) {
  if (usa) { // Starship plateada con aletas
    poli('#aab4bd', [-7, -10], [0, -26], [7, -10], [7, 20], [-7, 20]);
    poli('#4a5560', [-7, -12], [-12, -4], [-7, -3]); poli('#4a5560', [7, -12], [12, -4], [7, -3]);
    poli('#4a5560', [-7, 9], [-14, 21], [-7, 21]); poli('#4a5560', [7, 9], [14, 21], [7, 21]);
    for (let i = 0; i < 5; i++) caja(i % 2 ? '#fff' : '#b22234', -6, -5 + i * 2, 12, 2);
    caja('#3c3b6e', -6, -5, 6, 6);
  } else { // cohete chino blanco con propulsores laterales
    poli('#e8edf2', [-6, -12], [0, -26], [6, -12], [6, 20], [-6, 20]);
    for (const x of [-11, 6]) poli('#c3ccd5', [x, 4], [x + 2.5, -2], [x + 5, 4], [x + 5, 21], [x, 21]);
    caja('#de2910', -6, -5, 12, 9);
    g.fillStyle = '#ffde00'; g.font = '8px sans-serif'; g.textAlign = 'center'; g.fillText('★', -2, 3);
  }
}

function estacion() {
  caja('#8d99a6', -26, -1.5, 52, 3);
  for (const x of [-26, -17, 11, 20]) { caja('#b8860b', x, -13, 6, 11); caja('#b8860b', x, 2, 6, 11); }
  caja('#e8edf2', -8, -5, 16, 10); caja('#c3ccd5', -3, -10, 6, 20);
}

function escena(p, w, h, ms) {
  const u = (ms / 20000 + p.desfase) % 1, ancho = w + 80;
  for (const usa of [true, false]) {
    const contacto = (usa ? 40 : w + 40) / ancho; // cuando la estación pasa por ese lado
    const r = (u - contacto + 1.5) % 1, sube = r < .5;
    const f = sube ? r * 2 : (r - .5) * 2, s = f * f * (3 - 2 * f);
    const vaiven = sube ? 0 : Math.sin(f * 25) * (1 - f);
    const x = (usa ? w : 0) + vaiven * 6, y = h - 22 - (sube ? s : 1 - s) * (h - 48);
    const fuego = sube || Math.sin(ms / 220) > .2;
    const lista = p[usa ? 'humoUsa' : 'humoChn'] ||= [];
    if (!quieto && lista.length < 60) {
      const tonos = !sube ? ['#cfe4f5'] : usa ? ['#b22234', '#dfe3e8', '#3c3b6e'] : ['#de2910', '#ffde00'];
      lista.push({ x: x + Math.random() * 6 - 3, y: y + 24, vx: Math.random() - .5, vy: .5 + Math.random(), vida: 1, c: tonos[Math.floor(ms / 250) % tonos.length], nieve: !sube });
    }
    for (let i = lista.length - 1; i >= 0; i--) {
      const q = lista[i];
      if ((q.vida -= .022) <= 0) { lista.splice(i, 1); continue; }
      q.x += q.vx; q.y += q.vy;
      g.globalAlpha = q.vida * .65; g.fillStyle = q.c;
      g.beginPath(); g.arc(q.x, q.y, 3 + (1 - q.vida) * 7, 0, 7); g.fill();
      if (q.nieve && i % 3 === 0) { g.globalAlpha = q.vida; caja('#8fd3ff', q.x + 5, q.y, 2.5, 2.5); }
    }
    g.globalAlpha = 1;
    g.save();
    g.translate(x, y); g.rotate(vaiven * .2); // la punta siempre hacia arriba
    if (fuego) {
      const largo = 12 + Math.random() * 10;
      poli('#ff6a00', [-6, 20], [0, 22 + largo], [6, 20]); poli('#ffe600', [-3, 20], [0, 20 + largo * .7], [3, 20]);
    }
    if (Math.abs(vaiven) > .25) { // propulsor lateral que estabiliza
      const d = Math.sign(vaiven);
      poli('#ff9500', [d * 7, 8], [d * 18, 11], [d * 7, 14]);
    }
    cohete(usa);
    g.restore();
  }
  g.save(); g.translate(w + 40 - u * ancho, 2); estacion(); g.restore();
}

// Punto del borde a una distancia d, en sentido horario
function punto(d, w, h) {
  const t = 2 * (w + h);
  d = ((d % t) + t) % t;
  if (d < w) return [d, 0];
  if (d < w + h) return [w, d - w];
  if (d < 2 * w + h) return [2 * w + h - d, h];
  return [0, t - d];
}

function mover(ms) {
  const k = devicePixelRatio || 1, W = document.documentElement.clientWidth, H = innerHeight;
  if (capa.width !== Math.round(W * k) || capa.height !== Math.round(H * k)) {
    capa.width = Math.round(W * k); capa.height = Math.round(H * k);
    capa.style.width = W + 'px'; capa.style.height = H + 'px';
  }
  g.setTransform(k, 0, 0, k, 0, 0);
  g.clearRect(0, 0, W, H);
  const cab = document.querySelector('header');
  const tope = cab && /fixed|sticky/.test(getComputedStyle(cab).position) ? Math.max(0, cab.getBoundingClientRect().bottom) : 0;
  g.save();
  g.beginPath(); g.rect(0, tope, W, H - tope); g.clip();
  for (const p of vistas) {
    const r = p.card.getBoundingClientRect(), w = r.width, h = r.height;
    if (!w || !h) continue;
    g.save();
    g.translate(r.left, r.top);
    if (p.nave) { escena(p, w, h, ms); g.restore(); continue; }
    const total = ms / 7000 + p.desfase, d = (total % 1) * 2 * (w + h);
    const modo = Math.floor(total) % 4; // 0 humo con nieve, 1 humo, 2 fuego, 3 arcoíris
    const [x, y] = punto(d, w, h);
    const a = punto(d - 14, w, h), b = punto(d + 14, w, h);
    const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);

    if (modo === 3) {
      g.lineWidth = 5;
      colores.forEach((col, i) => {
        g.strokeStyle = col; g.beginPath();
        for (let s = 0; s <= 24; s += 4) g.lineTo(...punto(d - 18 - i * 24 - s, w, h));
        g.stroke();
      });
    } else if (!quieto && p.humo.length < 90) {
      for (let i = 0; i < 2; i++) p.humo.push({ x: x - Math.cos(ang) * 18, y: y - Math.sin(ang) * 18, vx: Math.random() - .5, vy: Math.random() - .7, vida: 1, modo });
    }
    p.humo = p.humo.filter(q => (q.vida -= .02) > 0);
    for (const q of p.humo) {
      q.x += q.vx; q.y += q.vy;
      const tono = q.modo === 2 ? q.vida * 55 : (q.x + q.y + ms / 10) % 360;
      g.globalAlpha = q.vida * .7;
      g.fillStyle = q.modo === 1 ? '#9aa4ad' : `hsl(${tono},100%,55%)`;
      g.beginPath();
      g.arc(q.x, q.y, q.modo === 2 ? q.vida * 8 : (1 - q.vida) * 10 + 3, 0, 7);
      g.fill();
      if (q.modo === 0 && q.vida > .5) { g.fillStyle = '#fff'; g.fillRect(q.x + q.vx * 12, q.y + q.vy * 12, 3, 3); }
    }
      g.globalAlpha = 1;
    // las ruedas van apoyadas en la línea y el vehículo gira con ella
    g.translate(x, y);
    if (p.v === '✈️') g.rotate(ang + Math.PI / 4);
    else { g.rotate(ang); g.scale(-1, 1); }
    g.shadowColor = '#39ff14'; g.shadowBlur = 8; g.fillStyle = '#000';
    const base = p.v === '✈️' ? 15 : 5;
    if (p.img) { if (p.img.complete && p.img.naturalWidth) g.drawImage(p.img, -19, base - 38, 38, 38); }
    else { g.font = '30px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'bottom'; g.fillText(p.v, 0, base); }
    g.restore();
  }
  g.restore();
  requestAnimationFrame(mover);
}
requestAnimationFrame(mover);

/* ---------- Pedido por WhatsApp o Telegram ---------- */
let pedido = {};
try { pedido = JSON.parse(localStorage.getItem('bf-pedido')) || {}; } catch {}
const botonCarrito = [...document.querySelectorAll('button,a')].find(e => /mi carrito/i.test(e.textContent));
const panel = el('div', { id: 'bf-panel', hidden: true });
document.body.append(panel);

function guardar() {
  try { localStorage.setItem('bf-pedido', JSON.stringify(pedido)); } catch {}
  const total = Object.values(pedido).reduce((s, n) => s + n, 0);
  const num = botonCarrito && [...botonCarrito.querySelectorAll('*')].find(e => /^\d+$/.test(e.textContent.trim()));
  if (num) num.textContent = total;
}

function abrir() {
  panel.replaceChildren(el('h3', { textContent: 'Confirma tu pedido' }));
  const lista = el('ul');
  for (const [nombre, n] of Object.entries(pedido)) {
    const li = el('li', { className: 'bf-pedido-item' });

    const detalle = el('span', {
      className: 'bf-pedido-detalle',
      textContent: `${n} × ${nombre}`
    });

    const corazones = el('span', {
      className: 'bf-corazones',
      textContent: '❤️'.repeat(n),
      title: `${n} unidades en el pedido`,
      'aria-label': `${n} unidades`
    });

    const quitar = el('button', {
      type: 'button',
      className: 'bf-btn bf-quitar-uno',
      textContent: 'Quitar uno'
    });

    quitar.onclick = () => {
      if (--pedido[nombre] < 1) delete pedido[nombre];
      guardar();
      abrir();
    };

    const agregar = el('button', {
      type: 'button',
      className: 'bf-btn bf-agregar-uno',
      textContent: '🦗❤️ Agregar uno'
    });

    agregar.onclick = () => {
      pedido[nombre] = (pedido[nombre] || 0) + 1;
      guardar();
      abrir();
    };

    li.append(detalle, corazones, quitar, agregar);
    lista.append(li);
  }
  const nombre = el('input', {
    type: 'text',
    placeholder: 'Tu nombre completo',
    autocomplete: 'name',
    required: true,
    'aria-label': 'Nombre completo'
  });

  const dir = el('input', {
    type: 'text',
    placeholder: 'Dirección o referencia',
    autocomplete: 'street-address',
    required: true,
    'aria-label': 'Dirección o referencia'
  });

  const telefono = el('input', {
    type: 'tel',
    placeholder: 'Teléfono de contacto para llamadas',
    autocomplete: 'tel',
    inputMode: 'tel',
    required: true,
    'aria-label': 'Teléfono de contacto para llamadas'
  });

  const aviso = el('p', { className: 'bf-aviso-pedido' });
  const enviar = (texto, clase, base) => {
    const b = el('button', { type: 'button', className: 'bf-btn ' + clase, textContent: texto });
    b.onclick = () => {
      const items = Object.entries(pedido).map(([p, n]) => `- ${n} x ${p}`);
      if (!items.length) { aviso.textContent = 'Agrega al menos un producto.'; return; }
      const nombreCliente = nombre.value.trim();
      const direccionCliente = dir.value.trim();
      const telefonoCliente = telefono.value.trim();
      const digitosTelefono = telefonoCliente.replace(/\D/g, '');

      if (!nombreCliente || !direccionCliente || !telefonoCliente) {
        aviso.textContent = 'Completa tu nombre, dirección y teléfono de contacto.';
        return;
      }

      if (digitosTelefono.length < 7 || digitosTelefono.length > 15) {
        aviso.textContent = 'Introduce un teléfono válido de entre 7 y 15 dígitos.';
        telefono.focus();
        return;
      }

      const msg = `Hola, Biofarma. Confirmo mi pedido:\n${items.join('\n')}\nNombre: ${nombreCliente}\nDirección o referencia: ${direccionCliente}\nTeléfono de contacto para llamadas: ${telefonoCliente}`;
      navigator.clipboard?.writeText(msg).catch(() => {});
      aviso.textContent = 'Pulsa enviar en el chat. Si sale vacío, pega el mensaje copiado.';
      window.open(base + encodeURIComponent(msg), '_blank');
    };
    return b;
  };
  const cerrar = el('button', { type: 'button', className: 'bf-btn bf-az', textContent: 'Cerrar' });
  cerrar.onclick = () => { panel.hidden = true; };
  panel.append(lista, nombre, dir, telefono, aviso,
    enviar('Confirmar por WhatsApp', 'bf-wa', `https://wa.me/${TEL}?text=`),
    enviar('Confirmar por Telegram', 'bf-tg', `https://t.me/+${TEL}?text=`), cerrar);
  panel.hidden = false;
}

const esAgregar = b => b.classList.contains('product-consult') || /^(consultar|agregar al pedido)$/i.test(b.textContent.trim());
document.querySelectorAll('button,a').forEach(b => { if (esAgregar(b)) b.textContent = 'Agregar al pedido'; });
window.addEventListener('click', e => {
  const b = e.target.closest('button,a');
  if (!b || panel.contains(b)) return;
  if (b === botonCarrito) { e.preventDefault(); e.stopImmediatePropagation(); abrir(); return; }
  if (!esAgregar(b)) return;
  let n = b;
  while (n && !n.querySelector('h3')) n = n.parentElement;
  if (!n) return;
  e.preventDefault(); e.stopImmediatePropagation();
  const prod = n.querySelector('h3').textContent.trim();
  pedido[prod] = (pedido[prod] || 0) + 1;
  guardar(); abrir();
}, true);
guardar();

/* ---------- Botones de delivery y emergencias ---------- */
if (cards.delivery) {
  const b = el('button', { type: 'button', className: 'bf-btn bf-az', textContent: '🛒 Ver mi pedido' });
  b.onclick = abrir;
  cards.delivery.append(b);
}
if (cards.emergencia) {
  cards.emergencia.querySelectorAll('a[href*="t.me"]').forEach(a => a.remove());
  [['💬 WhatsApp', 'bf-wa', `https://wa.me/${TEL}`], ['✈️ Telegram', 'bf-tg', `https://t.me/+${TEL}`], ['📍 Cómo llegar', 'bf-az', 'geo:-13.50910395,-72.52759765']]
    .forEach(([t, c, href]) => {
      const a = el('a', {
        textContent: t,
        className: 'bf-btn ' + c + (t.includes('Cómo llegar') ? ' bf-map-selector' : ''),
        href,
        target: '_blank',
        rel: 'noopener'
      });
      cards.emergencia.append(a);
    });
}

/* ---------- Selector universal de mapas BIOFARMA ---------- */
const MAP_LAT = '-13.50910395';
const MAP_LON = '-72.52759765';
const MAP_GEO = `geo:${MAP_LAT},${MAP_LON}`;

const mapaDialog = el('dialog', {
  id: 'bf-map-dialog',
  className: 'bf-map-dialog'
});

mapaDialog.innerHTML = `
  <div class="bf-map-panel">
    <button type="button" class="bf-map-close" aria-label="Cerrar">×</button>
    <div class="bf-map-heading">
      <span class="bf-map-pin">🌍</span>
      <h2>Mapas del mundo</h2>
      <p class="bf-map-subtitle">Selecciona una región o categoría.</p>
    </div>
    <button type="button" class="bf-map-back" hidden>← Volver al directorio</button>
    <div class="bf-map-options"></div>
    <p class="bf-map-address">
      Frente a la Plaza de Armas de Mollepata.<br>
      Calle Ayacucho · Anta · Cusco · Perú
    </p>
  </div>
`;

document.body.append(mapaDialog);


/* Directorio internacional de aplicaciones cartográficas */
const directoriosMapas = [
  {
    nombre: 'América',
    icono: '🌎',
    detalle: 'Norte, Centro y Sudamérica',
    mapas: [
      {
        nombre: 'Google Maps',
        icono: '🌐',
        detalle: 'Navegación internacional',
        url: `https://www.google.com/maps/dir/?api=1&destination=${MAP_LAT},${MAP_LON}`
      },
      {
        nombre: 'Apple Maps',
        icono: '🍎',
        detalle: 'iPhone y iPad',
        url: `https://maps.apple.com/?daddr=${MAP_LAT},${MAP_LON}`
      },
      {
        nombre: 'Waze',
        icono: '🚙',
        detalle: 'Tráfico y navegación',
        url: `https://waze.com/ul?ll=${MAP_LAT}%2C${MAP_LON}&navigate=yes`
      },
      {
        nombre: 'Bing Maps',
        icono: '🗺️',
        detalle: 'Cartografía internacional',
        url: `https://www.bing.com/maps?cp=${MAP_LAT}~${MAP_LON}&lvl=17`
      }
    ]
  },
  {
    nombre: 'Rusia',
    icono: '🇷🇺',
    detalle: 'Servicios cartográficos rusos',
    mapas: [
      {
        nombre: 'Yandex Maps',
        icono: '🔴',
        detalle: 'Mapa y navegación',
        url: `https://yandex.com/maps/?ll=${MAP_LON}%2C${MAP_LAT}&z=17&pt=${MAP_LON}%2C${MAP_LAT}`
      },
      {
        nombre: '2GIS',
        icono: '🏙️',
        detalle: 'Mapas urbanos y directorios',
        url: `https://2gis.com/?m=${MAP_LON}%2C${MAP_LAT}%2F17`
      }
    ]
  },
  {
    nombre: 'China',
    icono: '🇨🇳',
    detalle: 'Plataformas cartográficas chinas',
    mapas: [
      {
        nombre: 'Amap',
        icono: '🗺️',
        detalle: 'Gaode Maps · Coordenadas WGS84',
        url: `https://uri.amap.com/marker?position=${MAP_LON},${MAP_LAT}&name=Biofarma&coordinate=wgs84`
      },
      {
        nombre: 'Baidu Maps',
        icono: '📌',
        detalle: 'Búsqueda por dirección',
        url: 'https://map.baidu.com/search/' +
          encodeURIComponent('Biofarma, Mollepata, Anta, Cusco, Peru')
      }
    ]
  },
  {
    nombre: 'Europa',
    icono: '🇪🇺',
    detalle: 'Alternativas europeas',
    mapas: [
      {
        nombre: 'HERE WeGo',
        icono: '🧭',
        detalle: 'Mapas y navegación',
        url: `https://wego.here.com/?map=${MAP_LAT},${MAP_LON},15,normal`
      },
      {
        nombre: 'Mapy.com',
        icono: '🌍',
        detalle: 'Mapas y rutas',
        url: `https://mapy.com/?x=${MAP_LON}&y=${MAP_LAT}&z=17`
      }
    ]
  },
  {
    nombre: 'Internacionales',
    icono: '🌐',
    detalle: 'Servicios con alcance mundial',
    mapas: [
      {
        nombre: 'OpenStreetMap',
        icono: '🌍',
        detalle: 'Mapa colaborativo mundial',
        url: `https://www.openstreetmap.org/?mlat=${MAP_LAT}&mlon=${MAP_LON}#map=18/${MAP_LAT}/${MAP_LON}`
      },
      {
        nombre: 'Mapas del dispositivo',
        icono: '📱',
        detalle: 'Aplicación compatible instalada',
        url: MAP_GEO
      }
    ]
  },
  {
    nombre: 'Código abierto',
    icono: '🌱',
    detalle: 'Alternativas comunitarias',
    mapas: [
      {
        nombre: 'OpenStreetMap',
        icono: '🌍',
        detalle: 'Proyecto cartográfico abierto',
        url: `https://www.openstreetmap.org/?mlat=${MAP_LAT}&mlon=${MAP_LON}#map=18/${MAP_LAT}/${MAP_LON}`
      },
      {
        nombre: 'Organic Maps',
        icono: '🌿',
        detalle: 'Mapa BIOFARMA · Enlace oficial',
        url: `https://omaps.app/map?v=1&ll=${MAP_LAT},${MAP_LON}&n=Biofarma`
      },
      {
        nombre: 'OsmAnd',
        icono: '🧭',
        detalle: 'Navegación basada en OpenStreetMap',
        url: `https://osmand.net/map/?pin=${MAP_LAT},${MAP_LON}#17/${MAP_LAT}/${MAP_LON}`
      },
      {
        nombre: 'CoMaps',
        icono: '🌳',
        detalle: 'Abrir mediante mapas compatibles',
        url: MAP_GEO
      }
    ]
  },
  {
    nombre: 'Privacidad',
    icono: '🔒',
    detalle: 'Opciones con menor dependencia de grandes plataformas',
    mapas: [
      {
        nombre: 'Organic Maps',
        icono: '🌿',
        detalle: 'Mapa BIOFARMA · Enlace oficial',
        url: `https://omaps.app/map?v=1&ll=${MAP_LAT},${MAP_LON}&n=Biofarma`
      },
      {
        nombre: 'OsmAnd',
        icono: '🧭',
        detalle: 'Control de mapas y datos locales',
        url: `https://osmand.net/map/?pin=${MAP_LAT},${MAP_LON}#17/${MAP_LAT}/${MAP_LON}`
      },
      {
        nombre: 'CoMaps',
        icono: '🌳',
        detalle: 'Abrir mediante mapas compatibles',
        url: MAP_GEO
      },
      {
        nombre: 'OpenStreetMap',
        icono: '🌍',
        detalle: 'Consulta cartográfica abierta',
        url: `https://www.openstreetmap.org/?mlat=${MAP_LAT}&mlon=${MAP_LON}#map=18/${MAP_LAT}/${MAP_LON}`
      }
    ]
  },
  /*
  {
    nombre: 'Red Tor',
    icono: '🧅',
    detalle: 'Información sobre acceso y privacidad',
    mapas: [],
    nota: 'No se ha incorporado ningún enlace onion porque no disponemos de un servicio cartográfico onion oficial verificado. Puedes consultar mapas mediante aplicaciones compatibles y utilizar Tor Browser para los servicios web que admitan su acceso.'
  }
  */
];

const contenedorMapas = mapaDialog.querySelector('.bf-map-options');
const botonVolver = mapaDialog.querySelector('.bf-map-back');
const subtituloMapas = mapaDialog.querySelector('.bf-map-subtitle');

function crearOpcionMapa(opcion, esCategoria = false) {
  const boton = el('button', {
    type: 'button',
    className: 'bf-map-option' +
      (esCategoria ? ' bf-map-category' : '')
  });

  boton.innerHTML = `
    <span class="${esCategoria ? 'bf-map-category-icon' : 'bf-map-option-icon'}">${opcion.icono}</span>
    <span class="${esCategoria ? 'bf-map-category-copy' : 'bf-map-option-copy'}">
      <strong>${opcion.nombre}</strong>
      <small>${opcion.detalle}</small>
    </span>
    <span class="${esCategoria ? 'bf-map-category-arrow' : 'bf-map-arrow'}" aria-hidden="true">
      ${esCategoria ? '›' : '↗'}
    </span>
  `;

  return boton;
}

function mostrarDirectorio() {
  contenedorMapas.replaceChildren();
  botonVolver.hidden = true;
  subtituloMapas.textContent = 'Selecciona una región o categoría.';

  directoriosMapas.forEach(directorio => {
    const boton = crearOpcionMapa({
      nombre: directorio.nombre,
      icono: directorio.icono,
      detalle: directorio.detalle
    }, true);

    boton.addEventListener('click', () => {
      mostrarAplicaciones(directorio);
    });

    contenedorMapas.append(boton);
  });
}

function mostrarAplicaciones(directorio) {
  contenedorMapas.replaceChildren();
  botonVolver.hidden = false;
  subtituloMapas.textContent =
    directorio.icono + ' ' + directorio.nombre;

  directorio.mapas.forEach(opcion => {
    const enlace = el('a', {
      className: 'bf-map-option',
      href: opcion.url,
      target: '_blank',
      rel: 'noopener noreferrer'
    });

    enlace.innerHTML = `
      <span class="bf-map-option-icon">${opcion.icono}</span>
      <span class="bf-map-option-copy">
        <strong>${opcion.nombre}</strong>
        <small>${opcion.detalle}</small>
      </span>
      <span class="bf-map-arrow" aria-hidden="true">↗</span>
    `;

    contenedorMapas.append(enlace);
  });

  if (directorio.nota) {
    const nota = el('p', {
      className: 'bf-map-note',
      textContent: directorio.nota
    });
    contenedorMapas.append(nota);
  }
}

botonVolver.addEventListener('click', mostrarDirectorio);
mostrarDirectorio();

mapaDialog.querySelector('.bf-map-close').addEventListener(
  'click',
  () => mapaDialog.close()
);

mapaDialog.addEventListener('click', event => {
  if (event.target === mapaDialog) mapaDialog.close();
});

document.addEventListener('click', event => {
  const trigger = event.target.closest(
    '.location-float, .bf-map-selector'
  );

  if (!trigger) return;

  event.preventDefault();

  if (!mapaDialog.open) mapaDialog.showModal();
});

})();
