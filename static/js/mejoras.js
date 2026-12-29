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
.bf-pista{position:absolute;left:-36px;top:-36px;max-width:none!important;pointer-events:none;z-index:2}
.bf-veh{position:absolute;left:0;top:0;font-size:30px;line-height:1;pointer-events:none;z-index:3;transform-origin:0 0;width:max-content;filter:drop-shadow(0 0 6px #39ff14)}
.bf-veh img{width:38px;display:block}
.bf-foto{display:block;width:100%;height:150px;object-fit:cover;border-radius:10px;margin-bottom:12px}
.bf-extra{font-size:1.25rem!important;line-height:1.6}
.bf-btn{display:inline-block;border:0;border-radius:999px;padding:10px 16px;margin:6px 6px 0 0;color:#fff;font:700 15px system-ui;cursor:pointer;text-decoration:none}
.bf-wa{background:#128c4a}.bf-tg{background:#1c7fc0}.bf-az{background:#071d34}
#bf-panel{position:fixed;inset:auto 0 0 0;max-width:460px;max-height:80vh;overflow:auto;margin:auto;background:#fff;color:#071d34;padding:20px;border-radius:18px 18px 0 0;box-shadow:0 -8px 40px #0006;z-index:9999}
#bf-panel input{box-sizing:border-box;width:100%;padding:10px;margin:5px 0;font-size:16px}
#bf-panel li{margin:8px 0}`;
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
const M = 36, pistas = [], vistas = new Set();
const ojo = new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? vistas.add(e.target.bf) : vistas.delete(e.target.bf)));

function animar(card, v) {
  if (!card || card.bf) return;
  card.classList.add('bf-card');
  const lienzo = el('canvas', { className: 'bf-pista' });
  const veh = el('span', { className: 'bf-veh' });
  veh.append(v.includes('/') ? el('img', { src: v, alt: '' }) : v);
  veh.setAttribute('aria-hidden', 'true');
  card.append(lienzo, veh);
  card.bf = { card, v, veh, lienzo, humo: [], desfase: pistas.length * .23 };
  pistas.push(card.bf);
  ojo.observe(card);
}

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
document.querySelectorAll('button,a').forEach(b => {
  if (!/^consultar$/i.test(b.textContent.trim())) return;
  let n = b;
  while (n && !n.querySelector('h3')) n = n.parentElement;
  if (n) animar(n, tema(n));
});
document.querySelectorAll('img[src*="biofarma-"]').forEach(i => animar(i.closest('figure') || i.parentElement, '🛵'));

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
  for (const p of vistas) {
    const w = p.card.clientWidth, h = p.card.clientHeight;
    if (!w || !h) continue;
    const c = p.lienzo, g = c.getContext('2d');
    if (c.width !== w + 2 * M || c.height !== h + 2 * M) { c.width = w + 2 * M; c.height = h + 2 * M; }
    g.clearRect(0, 0, c.width, c.height);
    const total = ms / 7000 + p.desfase, d = (total % 1) * 2 * (w + h);
    const modo = Math.floor(total) % 4; // 0 humo con nieve, 1 humo, 2 fuego, 3 arcoíris
    const [x, y] = punto(d, w, h);
    const a = punto(d - 14, w, h), b = punto(d + 14, w, h);
    const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);

    if (modo === 3) {
      g.lineWidth = 5;
      colores.forEach((col, i) => {
        g.strokeStyle = col; g.beginPath();
        for (let s = 0; s <= 24; s += 4) g.lineTo(...punto(d - 18 - i * 24 - s, w, h).map(n => n + M));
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
      g.arc(q.x + M, q.y + M, q.modo === 2 ? q.vida * 8 : (1 - q.vida) * 10 + 3, 0, 7);
      g.fill();
      if (q.modo === 0 && q.vida > .5) { g.fillStyle = '#fff'; g.fillRect(q.x + M + q.vx * 12, q.y + M + q.vy * 12, 3, 3); }
    }
    g.globalAlpha = 1;
    // las ruedas van apoyadas en la línea y el vehículo gira con ella
    const giro = p.v === '✈️'
      ? `rotate(${ang + Math.PI / 4}rad) translate(-50%,-50%)`
      : `rotate(${ang}rad) scaleX(-1) translate(-50%,-85%)`;
    p.veh.style.transform = `translate(${x}px,${y}px) ${giro}`;
  }
  if (!quieto) requestAnimationFrame(mover);
}
if (quieto) setTimeout(() => mover(0), 300); else requestAnimationFrame(mover);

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
    const li = el('li', { textContent: `${n} × ${nombre} ` });
    const quitar = el('button', { type: 'button', textContent: 'Quitar uno' });
    quitar.onclick = () => { if (--pedido[nombre] < 1) delete pedido[nombre]; guardar(); abrir(); };
    li.append(quitar);
    lista.append(li);
  }
  const nombre = el('input', { placeholder: 'Tu nombre' });
  const dir = el('input', { placeholder: 'Dirección o referencia' });
  const aviso = el('p');
  const enviar = (texto, clase, base) => {
    const b = el('button', { type: 'button', className: 'bf-btn ' + clase, textContent: texto });
    b.onclick = () => {
      const items = Object.entries(pedido).map(([p, n]) => `- ${n} x ${p}`);
      if (!items.length) { aviso.textContent = 'Agrega al menos un producto.'; return; }
      if (!nombre.value.trim() || !dir.value.trim()) { aviso.textContent = 'Escribe tu nombre y dirección.'; return; }
      const msg = `Hola, Biofarma. Confirmo mi pedido:\n${items.join('\n')}\nNombre: ${nombre.value}\nDirección: ${dir.value}`;
      navigator.clipboard?.writeText(msg).catch(() => {});
      aviso.textContent = 'Pulsa enviar en el chat. Si sale vacío, pega el mensaje copiado.';
      window.open(base + encodeURIComponent(msg), '_blank');
    };
    return b;
  };
  const cerrar = el('button', { type: 'button', className: 'bf-btn bf-az', textContent: 'Cerrar' });
  cerrar.onclick = () => { panel.hidden = true; };
  panel.append(lista, nombre, dir, aviso,
    enviar('Confirmar por WhatsApp', 'bf-wa', `https://wa.me/${TEL}?text=`),
    enviar('Confirmar por Telegram', 'bf-tg', `https://t.me/+${TEL}?text=`), cerrar);
  panel.hidden = false;
}

const esAgregar = b => /^(consultar|agregar al pedido)$/i.test(b.textContent.trim());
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
  [['💬 WhatsApp', 'bf-wa', `https://wa.me/${TEL}`], ['✈️ Telegram', 'bf-tg', `https://t.me/+${TEL}`], ['📍 Cómo llegar', 'bf-az', 'https://maps.app.goo.gl/9QXj4Y8rY7k9udqz9']]
    .forEach(([t, c, href]) => cards.emergencia.append(el('a', { textContent: t, className: 'bf-btn ' + c, href, target: '_blank', rel: 'noopener' })));
}
})();
