(() => {
    "use strict";

    const selector = "main img";

    const dialog = document.createElement("dialog");
    dialog.className = "bf-lightbox";
    dialog.setAttribute("aria-label", "Producto ampliado");

    dialog.innerHTML = `
        <button class="bf-lightbox-close" type="button"
                aria-label="Cerrar">×</button>

        <button class="bf-lightbox-fullscreen" type="button"
                aria-label="Pantalla completa">⛶</button>

        <div class="bf-lightbox-panel">
            <img class="bf-lightbox-image" alt="">
            <h2 class="bf-lightbox-title"></h2>
            <button class="bf-add-order" type="button">
                🛒 AGREGAR AL PEDIDO
            </button>
            <div class="bf-lightbox-caption"></div>
        </div>
    `;

    document.body.append(dialog);

    const img = dialog.querySelector(".bf-lightbox-image");
    const title = dialog.querySelector(".bf-lightbox-title");
    const addButton = dialog.querySelector(".bf-add-order");
    const closeButton = dialog.querySelector(".bf-lightbox-close");
    const fullscreenButton = dialog.querySelector(".bf-lightbox-fullscreen");
    const caption = dialog.querySelector(".bf-lightbox-caption");

    let previousFocus = null;

    function openImage(image) {
        previousFocus = image;

        img.src = image.currentSrc || image.src;
        img.alt = image.alt || "Fotografía de Biofarma";

        const product = image.closest(".product-card");
        const productName = product?.querySelector("h3")?.textContent.trim();

        if (productName) {
            title.textContent = productName;
            title.hidden = false;
            addButton.hidden = false;
        } else {
            title.hidden = true;
            addButton.hidden = true;
        }

        caption.textContent = image.alt || "";

        dialog.showModal();
        closeButton.focus();
    }

    function closeImage() {
        if (dialog.open) dialog.close();
    }

    document.addEventListener("click", event => {
        const image = event.target.closest(selector);
        if (!image || image.closest("a, button")) return;

        event.preventDefault();
        openImage(image);
    });

    document.querySelectorAll(selector).forEach(image => {
        image.classList.add("bf-zoomable");
        image.setAttribute("tabindex", "0");
        image.setAttribute("role", "button");
        image.setAttribute("aria-label", "Ampliar fotografía");
    });

    document.addEventListener("keydown", event => {
        if (!event.target.matches(selector)) return;

        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openImage(event.target);
        }
    });

    closeButton.addEventListener("click", closeImage);

    // Conectar el botón grande con el carrito existente.
    addButton.addEventListener("click", () => {
        const product = previousFocus?.closest(".product-card");
        const trigger = product?.querySelector(".product-consult");

        if (!trigger) {
            console.warn("No se encontró el botón de pedido del producto.");
            return;
        }

        // Activa el detector de pedidos de mejoras.js.
        trigger.click();

        // Cerramos el visor después de activar el pedido.
        closeImage();
    });

    dialog.addEventListener("click", event => {
        if (event.target === dialog) closeImage();
    });

    dialog.addEventListener("close", () => {
        img.removeAttribute("src");

        if (previousFocus?.isConnected) {
            previousFocus.focus({ preventScroll: true });
        }

        previousFocus = null;
    });

    fullscreenButton.addEventListener("click", async () => {
        try {
            if (!document.fullscreenElement) {
                await dialog.requestFullscreen();
            } else {
                await document.exitFullscreen();
            }
        } catch (error) {
            console.warn("Pantalla completa no disponible:", error);
        }
    });
})();
