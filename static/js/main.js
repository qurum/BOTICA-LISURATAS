const menuToggle = document.querySelector(".menu-toggle");
const mobileMenu = document.querySelector("#mobile-menu");
const toast = document.querySelector("#site-toast");
const searchInput = document.querySelector("#catalog-search");
let toastTimeout;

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

document.querySelector(".cart-button").addEventListener("click", () => {
  showMessage("El carrito estará disponible cuando publiquemos el catálogo.");
});

document.querySelector(".search-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const query = searchInput.value.trim();
  showMessage(query
    ? "Todavía estamos preparando el catálogo. Pronto podrás buscar productos."
    : "Escribe el nombre de un producto para buscarlo.");
});

document.querySelectorAll("[data-category]").forEach((categoryLink) => {
  categoryLink.addEventListener("click", () => {
    const categoryName = categoryLink.querySelector(".category-title").textContent;
    showMessage(`La categoría ${categoryName} estará disponible pronto.`);
  });
});

document.querySelector("#current-year").textContent = String(new Date().getFullYear());
