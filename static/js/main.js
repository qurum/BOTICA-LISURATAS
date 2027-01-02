const menuToggle = document.querySelector(".menu-toggle");
const mobileMenu = document.querySelector("#mobile-menu");
const toast = document.querySelector("#site-toast");
const searchInput = document.querySelector("#catalog-search");
const productCards = [...document.querySelectorAll(".product-card")];
const filterButtons = [...document.querySelectorAll(".filter-chip")];
const emptyState = document.querySelector("#catalog-empty");
const resultsCount = document.querySelector("#results-count");
let selectedCategory = "all";
let toastTimeout;
const scrollSceneVideo = document.querySelector(".scroll-scene-video");
const sceneProducts = document.querySelector(".scene-products");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let scrollSceneFrame = 0;

function updateScrollScene() {
  if (reducedMotion.matches) {
    scrollSceneVideo.pause();
    sceneProducts.style.transform = "";
    return;
  }

  const scrollDistance = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollDistance > 0 ? Math.max(0, Math.min(1, window.scrollY / scrollDistance)) : 0;
  if (scrollSceneVideo.readyState >= 1 && Number.isFinite(scrollSceneVideo.duration)) {
    const targetTime = progress * Math.max(0, scrollSceneVideo.duration - 1 / 12);
    if (Math.abs(scrollSceneVideo.currentTime - targetTime) > 0.06) {
      scrollSceneVideo.currentTime = targetTime;
    }
  }
  const horizontalShift = (0.5 - progress) * 28;
  const verticalShift = (0.5 - progress) * 42;
  const rotation = (progress - 0.5) * 2;
  sceneProducts.style.transform = `translate3d(${horizontalShift}px, ${verticalShift}px, 0) rotate(${rotation}deg)`;
}

function scheduleScrollSceneUpdate() {
  if (scrollSceneFrame) return;
  scrollSceneFrame = window.requestAnimationFrame(() => {
    scrollSceneFrame = 0;
    updateScrollScene();
  });
}

scrollSceneVideo.addEventListener("loadedmetadata", updateScrollScene);
window.addEventListener("scroll", scheduleScrollSceneUpdate, { passive: true });
window.addEventListener("resize", scheduleScrollSceneUpdate);
reducedMotion.addEventListener("change", scheduleScrollSceneUpdate);
updateScrollScene();

function showMessage(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimeout);
  toastTimeout = window.setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 3200);
}

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Abrir menú" : "Cerrar menú");
  mobileMenu.classList.toggle("is-open", !isExpanded);
});

mobileMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menú");
    mobileMenu.classList.remove("is-open");
  });
});

document.querySelector(".search-toggle").addEventListener("click", () => {
  document.querySelector("#catalogo").scrollIntoView({ behavior: "smooth" });
  window.setTimeout(() => searchInput.focus(), 350);
});


function normalizeText(text) {
  return text.toLocaleLowerCase("es").normalize("NFD").replace(/\p{Diacritic}/gu, "");
}

function filterProducts() {
  const query = normalizeText(searchInput.value.trim());
  let visibleCount = 0;

  productCards.forEach((card) => {
    const matchesCategory = selectedCategory === "all" || card.dataset.category === selectedCategory;
    const matchesQuery = normalizeText(card.dataset.search).includes(query);
    const isVisible = matchesCategory && matchesQuery;
    card.hidden = !isVisible;
    if (isVisible) visibleCount += 1;
  });

  const countLabel = visibleCount === 1 ? "producto" : "productos";
  resultsCount.textContent = `${visibleCount} ${countLabel} en el catálogo`;
  emptyState.hidden = visibleCount > 0;
  if (visibleCount === 0) {
    const title = document.querySelector("#empty-title");
    const copy = document.querySelector("#empty-copy");
    title.textContent = query ? "No encontramos coincidencias" : "Aún no identificamos productos aquí";
    copy.textContent = query
      ? "Prueba con otra palabra o categoría."
      : "Los productos de esta categoría se irán agregando al catálogo.";
  }
}

function selectCategory(category) {
  selectedCategory = category;
  filterButtons.forEach((button) => {
    const isSelected = button.dataset.filter === category;
    button.classList.toggle("is-active", isSelected);
    button.setAttribute("aria-pressed", String(isSelected));
  });
  filterProducts();
}

document.querySelector(".search-form").addEventListener("submit", (event) => {
  event.preventDefault();
  filterProducts();
});

searchInput.addEventListener("input", filterProducts);

filterButtons.forEach((button) => {
  button.addEventListener("click", () => selectCategory(button.dataset.filter));
});

document.querySelectorAll(".category-card[data-category]").forEach((categoryLink) => {
  categoryLink.addEventListener("click", () => {
    selectCategory(categoryLink.dataset.category);
  });
});

document.querySelectorAll(".product-consult").forEach((button) => {
  button.addEventListener("click", () => {
    showMessage("Consulta por WhatsApp la disponibilidad y presentación del producto.");
  });
});

document.querySelector(".clear-filters").addEventListener("click", () => {
  searchInput.value = "";
  selectCategory("all");
});

filterProducts();
document.querySelector("#current-year").textContent = String(new Date().getFullYear());

// Abrir WhatsApp y Telegram directo en la app
(function () {
  function enlaceDirecto(destino) {
    var url = new URL(destino, location.href);
    var ruta = url.pathname.slice(1), texto = url.searchParams.get('text');
    var extra = texto ? '&text=' + encodeURIComponent(texto) : '';
    if (url.hostname === 'wa.me') return 'whatsapp://send?phone=' + ruta.replace(/\D/g, '') + extra;
    if (url.hostname === 't.me') return 'tg://resolve?phone=' + ruta.replace(/\D/g, '') + extra;
    return '';
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href]'), app = a && enlaceDirecto(a.href);
    if (app) { e.preventDefault(); location.href = app; }
  }, true);
  document.addEventListener('DOMContentLoaded', function () { document.querySelectorAll('a[href]').forEach(function (a) { var app = enlaceDirecto(a.href); if (app) { a.href = app; a.removeAttribute('target'); } }); });
  var abrir = window.open;
  window.open = function (destino) {
    var app = destino && enlaceDirecto(destino);
    if (app) { location.href = app; return window; }
    return abrir.apply(window, arguments);
  };
})();

// Letras que flamean como bandera
(function () {
  document.querySelectorAll('.eyebrow, .section-heading h2, .catalog-top h2').forEach(function (titulo) {
    titulo.setAttribute('aria-label', titulo.textContent.trim());
    var caminante = document.createTreeWalker(titulo, NodeFilter.SHOW_TEXT), textos = [], n = 0;
    while (caminante.nextNode()) textos.push(caminante.currentNode);
    textos.forEach(function (nodo) {
      var trozos = document.createDocumentFragment();
      nodo.textContent.split(/(\s+)/).forEach(function (palabra) {
        if (!palabra.trim()) { trozos.append(palabra); return; }
        var grupo = document.createElement('span');
        grupo.className = 'bf-palabra';
        grupo.setAttribute('aria-hidden', 'true');
        Array.from(palabra).forEach(function (letra) {
          var s = document.createElement('span');
          s.className = 'bf-letra';
          s.textContent = letra;
          s.style.animationDelay = (n * 0.08) + 's, ' + (n * 0.25) + 's';
          n++;
          grupo.append(s);
        });
        trozos.append(grupo);
      });
      nodo.replaceWith(trozos);
    });
  });
})();
