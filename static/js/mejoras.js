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
.bf-pista{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none}
.bf-pista rect{fill:none;stroke-linecap:round}
.bf-veh{position:absolute;left:0;top:0;font-size:30px;line-height:1;pointer-events:none;z-index:3;filter:drop-shadow(0 0 6px #39ff14)}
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

/* ---------- Bordes: neón, arcoíris y vehículos ---------- */
const NS = 'http://www.w3.org/2000/svg';
const colores = ['#ff004c', '#ff9500', '#ffe600', '#39ff14', '#00cfff', '#8a2bff'];
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
const pistas = [];
Object.keys(VEHICULOS).forEach((k, i) => {
  const card = cards[k];
  if (!card) return;
  const foto = el('img', { className: 'bf-foto', src: '/static/images/servicios/' + FOTOS[k], alt: '' });
  foto.onerror = () => foto.remove();
  card.prepend(foto);
  card.classList.add('bf-card');
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('class', 'bf-pista');
  const rect = color => {
    const r = document.createElementNS(NS, 'rect');
    Object.entries({ width: '100%', height: '100%', rx: 14, stroke: color, 'stroke-width': 4 }).forEach(a => r.setAttribute(...a));
    r.style.filter = `drop-shadow(0 0 5px ${color})`;
    svg.append(r);
    return r;
  };
  rect('#39ff14').style.opacity = .35;
  const estela = colores.map(rect);
  const veh = el('span', { className: 'bf-veh' });
  const v = VEHICULOS[k];
  veh.append(v.includes('/') ? el('img', { src: v, alt: '' }) : v);
  veh.setAttribute('aria-hidden', 'true');
  card.append(svg, veh);
  pistas.push({ card, base: estela[0], estela, veh, v, desfase: i * .23 });
});

function mover(ms) {
  for (const p of pistas) {
    const w = p.card.clientWidth, alto = p.card.clientHeight;
    const largo = p.base.getTotalLength();
    if (!largo) continue;
    const d = ((ms / 6000 + p.desfase) % 1) * largo;
    p.estela.forEach((r, i) => {
      r.style.strokeDasharray = `22 ${largo - 22}`;
      r.style.strokeDashoffset = -(d - (i + 1) * 22);
    });
    const a = p.base.getPointAtLength(d), b = p.base.getPointAtLength((d + 2) % largo);
    const ang = Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI;
    // el avión gira con la ruta; los demás miran hacia donde avanzan
    const giro = p.v === '✈️' ? `rotate(${ang + 45}deg)` : (Math.abs(ang) < 91 ? 'scaleX(-1)' : '');
    const x = Math.max(0, Math.min(a.x, w)), y = Math.max(0, Math.min(a.y, alto));
    p.veh.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%) ${giro}`;
  }
  if (!quieto) requestAnimationFrame(mover);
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
