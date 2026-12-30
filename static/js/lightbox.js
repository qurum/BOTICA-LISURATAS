/* BIOFARMA - Ampliador independiente de imágenes */
(() => {
    "use strict";

    const selector = "main img";

    const dialog = document.createElement("dialog");
    dialog.className = "bf-lightbox";
    dialog.setAttribute("aria-label", "Fotografía ampliada");

    dialog.innerHTML = `
        <button class="bf-lightbox-fullscreen"
                type="button"
                aria-label="Ver en pantalla completa"
                title="Pantalla completa">⛶</button>

        <button class="bf-lightbox-close"
                type="button"
                aria-label="Cerrar imagen"
                title="Cerrar">×</button>

        <img class="bf-lightbox-image" alt="">

        <div class="bf-lightbox-caption" aria-live="polite"></div>
    `;

    document.body.appendChild(dialog);

    const largeImage = dialog.querySelector(".bf-lightbox-image");
    const closeButton = dialog.querySelector(".bf-lightbox-close");
    const fullscreenButton = dialog.querySelector(".bf-lightbox-fullscreen");
    const caption = dialog.querySelector(".bf-lightbox-caption");

    let previousFocus = null;

    function openImage(image) {
        previousFocus = image;

        largeImage.src = image.currentSrc || image.src;
        largeImage.alt = image.alt || "Fotografía de Biofarma";
        caption.textContent = image.alt || "";

        dialog.showModal();
        closeButton.focus();
    }

    function closeImage() {
        if (dialog.open) {
            dialog.close();
        }
    }

    document.addEventListener("click", (event) => {
        const image = event.target.closest(selector);

        if (!image) return;

        // No interferir con imágenes que tengan enlaces o botones.
        if (image.closest("a, button")) return;

        event.preventDefault();
        openImage(image);
    });

    // Permite abrir imágenes también con teclado.
    document.querySelectorAll(selector).forEach((image) => {
        image.classList.add("bf-zoomable");
        image.setAttribute("tabindex", "0");
        image.setAttribute("role", "button");
        image.setAttribute("aria-label",
            `Ampliar imagen: ${image.alt || "Fotografía de Biofarma"}`
        );
    });

    document.addEventListener("keydown", (event) => {
        if (!event.target.matches(selector)) return;

        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openImage(event.target);
        }
    });

    closeButton.addEventListener("click", closeImage);

    dialog.addEventListener("click", (event) => {
        if (event.target === dialog) {
            closeImage();
        }
    });

    dialog.addEventListener("close", () => {
        largeImage.removeAttribute("src");

        if (previousFocus && previousFocus.isConnected) {
            previousFocus.focus({ preventScroll: true });
        }

        previousFocus = null;
    });

    fullscreenButton.addEventListener("click", async () => {
        try {
            if (document.fullscreenElement) {
                await document.exitFullscreen();
            } else if (dialog.requestFullscreen) {
                await dialog.requestFullscreen();
            }
        } catch (error) {
            console.warn("No se pudo activar pantalla completa:", error);
        }
    });
})();
