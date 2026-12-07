// Lógica compartida de la demo: cabecera, pie, tarjetas, pedido (carrito) y enlaces de WhatsApp.

const ICONO = {
  wa: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 20.5l1.3-4.2A8.5 8.5 0 1 1 8 19.4z"/><path d="M9.2 8.3c.3-.4.9-.4 1.1.1l.6 1.4c.1.3 0 .6-.2.8l-.5.5a6 6 0 0 0 2.7 2.7l.5-.5c.2-.2.5-.3.8-.2l1.4.6c.5.2.5.8.1 1.1-.7.7-1.7 1-2.7.5a9.4 9.4 0 0 1-4.3-4.3c-.5-1-.2-2 .5-2.7z"/></svg>',
  bolsa: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
  menu: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  flecha: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  logo: '<svg class="logo-simbolo" viewBox="0 0 34 40" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 25C12 20.5 7.5 16.5 8.2 11.6C8.8 7.6 14.2 6.6 17 11.4C19.8 6.6 25.2 7.6 25.8 11.6C26.5 16.5 22 20.5 17 25Z"/><path d="M17 25V31M17 34V39M12.5 1.5L14 5.5M2 16H6.5M28 14.5L32.5 13"/></svg>',
  fb: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z"/></svg>',
  ig: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/></svg>',
  tt: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5"/><path d="M14 3c.5 3 2.5 5 5.5 5.2"/></svg>',
};

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const img = (f) => 'assets/img/' + f;
const waUrl = (texto) => 'https://wa.me/' + TIENDA.whatsapp + '?text=' + encodeURIComponent(texto);
const precio = (p) => (p.precio == null ? 'Consultar precio' : 'S/ ' + p.precio.toFixed(2));
const buscarProducto = (id) => PRODUCTOS.find((p) => p.id === id);

// "el Polo Hesed", "la Polera Jesús Salva", "los polos para pareja Somos Uno"…
function nombreLargo(p) {
  if (p.tipo === 'Parejas') return 'polos para pareja ' + p.nombre;
  if (p.tipo === 'Personalizado') return 'polo personalizado ' + p.nombre;
  if (p.tipo === 'Oversize') return 'polo oversize ' + p.nombre;
  return p.tipo + ' ' + p.nombre;
}
const articulo = (p) => (p.tipo === 'Polera' ? 'la ' : p.tipo === 'Parejas' ? 'los ' : 'el ');
const mensajeConsulta = (p) => 'Hola Mera Hesed, me interesa ' + articulo(p) + nombreLargo(p) + '. ¿Me ayudan con talla, color y precio?';

const MENSAJES = {
  general: 'Hola Mera Hesed, quiero hacer un pedido. ¿Me ayudan?',
  personalizado: 'Hola Mera Hesed, quiero un polo personalizado. ¿Me ayudan?',
  amor: 'Hola Mera Hesed, quiero polos personalizados de Amor & Amistad. ¿Me ayudan?',
  pago: 'Hola Mera Hesed, les envío el comprobante de pago de mi pedido.',
  tallas: 'Hola Mera Hesed, tengo una duda sobre las tallas. ¿Me ayudan?',
};

// ---------- Pedido (se guarda en este navegador) ----------
const CLAVE = 'merahesed-pedido';
const Pedido = {
  leer() {
    try { return JSON.parse(localStorage.getItem(CLAVE)) || []; } catch (e) { return []; }
  },
  guardar(lineas) {
    localStorage.setItem(CLAVE, JSON.stringify(lineas));
    actualizarContador();
  },
  agregar(id, color, talla, cant) {
    const lineas = Pedido.leer();
    const igual = lineas.find((l) => l.id === id && l.color === color && l.talla === talla);
    if (igual) igual.cant = Math.min(50, igual.cant + cant);
    else lineas.push({ id, color, talla, cant });
    Pedido.guardar(lineas);
  },
  total: () => Pedido.leer().reduce((n, l) => n + l.cant, 0),
};

function lineaTexto(l) {
  const p = buscarProducto(l.id);
  const partes = [l.cant + ' × ' + p.tipo + ' ' + p.nombre];
  if (l.color) partes.push(l.color);
  partes.push('Talla ' + l.talla);
  return '• ' + partes.join(' · ');
}

function actualizarContador() {
  const n = Pedido.total();
  document.querySelectorAll('[data-contador]').forEach((el) => { el.textContent = n; });
}

// ---------- Cabecera y pie ----------
function cabecera() {
  const actual = new URLSearchParams(location.search).get('cat');
  const nav = Object.entries(CATEGORIAS).map(([k, v]) =>
    '<a href="catalogo.html?cat=' + k + '"' + (actual === k ? ' aria-current="page"' : '') + '>' + v + '</a>').join('');
  return '' +
    '<div class="topbar"><div class="contenedor topbar-in">' +
      '<span>Pedidos por WhatsApp: <a href="' + waUrl(MENSAJES.general) + '" target="_blank" rel="noopener">' + TIENDA.whatsappVisible + '</a></span>' +
      '<span class="solo-escritorio">Pago con Yape, Plin o transferencia</span>' +
    '</div></div>' +
    '<header class="cabecera"><div class="contenedor cabecera-in">' +
      '<a class="logo" href="index.html" aria-label="Mera Hesed, ir al inicio"><span class="logo-texto">Mera' + ICONO.logo + 'Hesed</span><span class="logo-lema">VISTE CON PROPÓSITO</span></a>' +
      '<nav class="nav" id="nav" aria-label="Categorías">' + nav + '</nav>' +
      '<div class="acciones">' +
        '<a class="boton-pedido" href="pedido.html">' + ICONO.bolsa + '<span class="solo-escritorio">Mi pedido</span><span class="contador" data-contador>0</span><span class="sr">prendas en tu pedido</span></a>' +
        '<a class="btn btn-teal btn-chico solo-escritorio" href="' + waUrl(MENSAJES.general) + '" target="_blank" rel="noopener">' + ICONO.wa + 'Pedir por WhatsApp</a>' +
        '<button class="boton-menu" type="button" aria-controls="nav" aria-expanded="false" aria-label="Menú">' + ICONO.menu + '</button>' +
      '</div>' +
    '</div></header>';
}

function pie() {
  return '' +
    '<footer class="pie"><div class="contenedor">' +
      '<div class="pie-fila">' +
        '<div class="pie-logo"><span class="fl">Mera<br>Hesed</span><span class="logo-lema">VISTE CON PROPÓSITO</span></div>' +
        '<nav aria-label="Tienda"><strong>Tienda</strong><a href="catalogo.html?cat=polos">Polos</a><a href="catalogo.html?cat=poleras">Poleras</a><a href="catalogo.html?cat=oversize">Oversize</a><a href="catalogo.html?cat=personalizados">Personalizados</a></nav>' +
        '<nav aria-label="Ayuda"><strong>Ayuda</strong><a href="index.html#como-comprar">Cómo comprar</a><a href="index.html#pagos">Medios de pago</a><a href="' + waUrl(MENSAJES.general) + '" target="_blank" rel="noopener">WhatsApp ' + TIENDA.whatsappVisible + '</a></nav>' +
        '<div><strong>Síguenos · @merahesed</strong><div class="redes">' +
          '<a href="https://www.facebook.com/merahesed" target="_blank" rel="noopener" aria-label="Facebook de Mera Hesed">' + ICONO.fb + '</a>' +
          '<a href="https://www.instagram.com/merahesed" target="_blank" rel="noopener" aria-label="Instagram de Mera Hesed">' + ICONO.ig + '</a>' +
          '<a href="https://www.tiktok.com/@merahesed.ropa" target="_blank" rel="noopener" aria-label="TikTok de Mera Hesed">' + ICONO.tt + '</a>' +
        '</div></div>' +
      '</div>' +
      '<p class="pie-legal">© 2026 Mera Hesed</p>' +
    '</div></footer>' +
    '<a class="wa-flotante" href="' + waUrl(MENSAJES.general) + '" target="_blank" rel="noopener" aria-label="Escríbenos por WhatsApp">' + ICONO.wa + '</a>' +
    '<div class="aviso" role="status" aria-live="polite"></div>';
}

function avisar(texto) {
  const el = document.querySelector('.aviso');
  el.innerHTML = texto;
  el.classList.add('visible');
  clearTimeout(avisar.t);
  avisar.t = setTimeout(() => el.classList.remove('visible'), 3500);
}

// ---------- Tarjeta de producto ----------
function tarjeta(p) {
  const url = 'producto.html?id=' + encodeURIComponent(p.id);
  return '' +
    '<article class="tarjeta">' +
      '<a class="tarjeta-foto zoom" href="' + url + '"><img src="' + img(p.fotos[0]) + '" alt="' + esc(p.tipo + ' ' + p.nombre) + '" loading="lazy"' + (p.encaje === 'contain' ? ' class="contener"' : '') + '></a>' +
      '<div class="tarjeta-info"><span class="tarjeta-tipo">' + esc(p.tipo) + '</span>' +
        '<a class="tarjeta-nombre" href="' + url + '">' + esc(p.nombre) + '</a>' +
        '<span class="tarjeta-precio">' + precio(p) + '</span></div>' +
      '<a class="btn btn-teal btn-bloque" href="' + waUrl(mensajeConsulta(p)) + '" target="_blank" rel="noopener">' + ICONO.wa + '<span>Pedir<span class="texto-largo"> por WhatsApp</span></span></a>' +
    '</article>';
}

// ---------- Páginas ----------
function paginaInicio() {
  document.getElementById('destacados').innerHTML = PRODUCTOS.filter((p) => p.destacado).map(tarjeta).join('');
}

function paginaCatalogo() {
  const params = new URLSearchParams(location.search);
  const estado = { cat: CATEGORIAS[params.get('cat')] ? params.get('cat') : 'todos', q: '', todo: false };
  const POR_PAGINA = 9;
  const $ = (s) => document.querySelector(s);

  function pintar() {
    const q = estado.q.trim().toLowerCase();
    const lista = PRODUCTOS.filter((p) => (estado.cat === 'todos' || p.cat === estado.cat) &&
      (!q || (p.nombre + ' ' + p.tipo).toLowerCase().includes(q)));
    const visibles = estado.todo ? lista : lista.slice(0, POR_PAGINA);
    $('#titulo-catalogo').textContent = estado.cat === 'todos' ? 'Catálogo 2026' : CATEGORIAS[estado.cat];
    $('#conteo').textContent = lista.length + (lista.length === 1 ? ' diseño' : ' diseños');
    $('#grilla').innerHTML = visibles.map(tarjeta).join('');
    $('#vacio').hidden = lista.length > 0;
    const mas = $('#ver-mas');
    mas.hidden = estado.todo || lista.length <= POR_PAGINA;
    mas.textContent = 'Ver ' + (lista.length - POR_PAGINA) + ' diseños más';
    const conteos = { todos: PRODUCTOS.length };
    PRODUCTOS.forEach((p) => { conteos[p.cat] = (conteos[p.cat] || 0) + 1; });
    $('#filtros').innerHTML = [['todos', 'Todos']].concat(Object.entries(CATEGORIAS)).map(([k, v]) =>
      '<button type="button" class="filtro" data-cat="' + k + '" aria-pressed="' + (estado.cat === k) + '"><span>' + v + '</span><span class="filtro-n">' + (conteos[k] || 0) + '</span></button>').join('');
  }

  $('#filtros').addEventListener('click', (e) => {
    const b = e.target.closest('[data-cat]');
    if (!b) return;
    estado.cat = b.dataset.cat; estado.todo = false;
    history.replaceState(null, '', estado.cat === 'todos' ? 'catalogo.html' : 'catalogo.html?cat=' + estado.cat);
    pintar();
  });
  $('#buscar').addEventListener('input', (e) => { estado.q = e.target.value; estado.todo = false; pintar(); });
  $('#ver-mas').addEventListener('click', () => { estado.todo = true; pintar(); });
  pintar();
}

function paginaProducto() {
  const p = buscarProducto(new URLSearchParams(location.search).get('id')) || PRODUCTOS[0];
  const estado = { foto: 0, color: p.colores && p.colores.length ? p.colores[0][0] : '', talla: 'M', cant: 1 };
  const $ = (s) => document.querySelector(s);
  document.title = p.tipo + ' ' + p.nombre + ' · Mera Hesed';
  $('#miga').textContent = p.nombre;
  $('#tipo').textContent = p.tipo + ' · Catálogo 2026';
  $('#nombre').textContent = p.nombre;
  $('#precio').textContent = precio(p);
  $('#descripcion').textContent = p.descripcion || 'Diseño del catálogo 2026 de Mera Hesed. Elige tu talla y te confirmamos colores disponibles por WhatsApp.';
  $('#grupo-color').hidden = !estado.color;

  function mensaje() {
    const lineas = ['Hola Mera Hesed, quiero pedir ' + articulo(p) + nombreLargo(p) + '.'];
    if (estado.color) lineas.push('• Color: ' + estado.color);
    lineas.push('• Talla: ' + estado.talla, '• Cantidad: ' + estado.cant, '¿Me confirman el precio y la disponibilidad?');
    return lineas.join('\n');
  }

  function pintar() {
    const foto = $('#foto');
    foto.src = img(p.fotos[estado.foto]);
    foto.alt = p.tipo + ' ' + p.nombre + (estado.foto ? ', otra vista' : '');
    foto.classList.toggle('contener', p.encaje === 'contain');
    $('#miniaturas').innerHTML = p.fotos.length < 2 ? '' : p.fotos.map((f, i) =>
      '<button type="button" class="miniatura" data-foto="' + i + '" aria-pressed="' + (i === estado.foto) + '" aria-label="Ver foto ' + (i + 1) + '"><img src="' + img(f) + '" alt=""></button>').join('');
    $('#colores').innerHTML = (p.colores || []).map(([n, hex]) =>
      '<button type="button" class="color" data-color="' + esc(n) + '" aria-pressed="' + (n === estado.color) + '" aria-label="' + esc(n) + '" title="' + esc(n) + '" style="background:' + hex + '"></button>').join('');
    $('#color-elegido').textContent = estado.color;
    $('#tallas').innerHTML = TALLAS.map((t) => '<button type="button" class="talla" data-talla="' + t + '" aria-pressed="' + (t === estado.talla) + '">' + t + '</button>').join('');
    $('#talla-elegida').textContent = estado.talla;
    $('#cantidad').textContent = estado.cant;
    $('#vista-mensaje').textContent = mensaje();
    $('#pedir').href = waUrl(mensaje());
  }

  document.querySelector('.producto').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.foto) estado.foto = +b.dataset.foto;
    else if (b.dataset.color) estado.color = b.dataset.color;
    else if (b.dataset.talla) estado.talla = b.dataset.talla;
    else if (b.id === 'menos') estado.cant = Math.max(1, estado.cant - 1);
    else if (b.id === 'mas') estado.cant = Math.min(20, estado.cant + 1);
    else if (b.id === 'agregar') {
      Pedido.agregar(p.id, estado.color, estado.talla, estado.cant);
      avisar('Agregado a tu pedido. <a href="pedido.html">Ver mi pedido</a>');
      return;
    } else return;
    pintar();
  });

  $('#relacionados').innerHTML = PRODUCTOS.filter((x) => x.id !== p.id && x.cat === p.cat).slice(0, 4).map(tarjeta).join('');
  pintar();
}

function paginaPedido() {
  const $ = (s) => document.querySelector(s);
  const datos = { nombre: $('#dato-nombre'), lugar: $('#dato-lugar'), nota: $('#dato-nota') };

  function mensaje(lineas) {
    const extra = [];
    if (datos.nombre.value.trim()) extra.push('Nombre: ' + datos.nombre.value.trim());
    if (datos.lugar.value.trim()) extra.push('Entrega en: ' + datos.lugar.value.trim());
    if (datos.nota.value.trim()) extra.push('Comentario: ' + datos.nota.value.trim());
    return ['Hola Mera Hesed, quiero hacer este pedido:'].concat(lineas.map(lineaTexto), extra, ['¿Me confirman el precio total y la disponibilidad?']).join('\n');
  }

  function pintar() {
    const lineas = Pedido.leer().filter((l) => buscarProducto(l.id));
    const vacio = lineas.length === 0;
    $('#pedido-vacio').hidden = !vacio;
    $('#pedido-lleno').hidden = vacio;
    if (vacio) return;
    $('#lineas').innerHTML = lineas.map((l, i) => {
      const p = buscarProducto(l.id);
      const detalle = [l.color, 'Talla ' + l.talla].filter(Boolean).join(' · ');
      return '<li class="linea">' +
        '<img src="' + img(p.fotos[0]) + '" alt="">' +
        '<div class="linea-info"><a href="producto.html?id=' + encodeURIComponent(p.id) + '"><strong>' + esc(p.tipo + ' ' + p.nombre) + '</strong></a><span>' + esc(detalle) + '</span><span class="tarjeta-precio">' + precio(p) + '</span></div>' +
        '<div class="linea-acciones"><div class="cantidad">' +
          '<button type="button" data-i="' + i + '" data-d="-1" aria-label="Quitar uno de ' + esc(p.nombre) + '">−</button><output>' + l.cant + '</output>' +
          '<button type="button" data-i="' + i + '" data-d="1" aria-label="Agregar uno de ' + esc(p.nombre) + '">+</button></div>' +
          '<button type="button" class="enlace" data-quitar="' + i + '">Quitar</button></div>' +
      '</li>';
    }).join('');
    const n = lineas.reduce((s, l) => s + l.cant, 0);
    $('#resumen-cant').textContent = n === 1 ? '1 prenda' : n + ' prendas';
    const texto = mensaje(lineas);
    $('#vista-mensaje').textContent = texto;
    $('#enviar').href = waUrl(texto);
  }

  $('#lineas').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    const lineas = Pedido.leer();
    if (b.dataset.quitar) lineas.splice(+b.dataset.quitar, 1);
    else { const l = lineas[+b.dataset.i]; l.cant = Math.min(50, Math.max(1, l.cant + +b.dataset.d)); }
    Pedido.guardar(lineas);
    pintar();
  });
  $('#vaciar').addEventListener('click', () => { Pedido.guardar([]); pintar(); });
  Object.values(datos).forEach((el) => el.addEventListener('input', pintar));
  pintar();
}

// ---------- Arranque ----------
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('cabecera').outerHTML = cabecera();
  document.getElementById('pie').outerHTML = pie();
  document.querySelectorAll('[data-wa]').forEach((a) => { a.href = waUrl(MENSAJES[a.dataset.wa]); });
  document.querySelector('.boton-menu').addEventListener('click', (e) => {
    const abierto = document.querySelector('.cabecera').classList.toggle('menu-abierto');
    e.currentTarget.setAttribute('aria-expanded', abierto);
  });
  actualizarContador();
  const pagina = document.body.dataset.pagina;
  if (pagina === 'inicio') paginaInicio();
  if (pagina === 'catalogo') paginaCatalogo();
  if (pagina === 'producto') paginaProducto();
  if (pagina === 'pedido') paginaPedido();
});
