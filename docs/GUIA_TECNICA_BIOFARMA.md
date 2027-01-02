# BIOFARMA - Guía técnica

Las reglas de trabajo y publicación están en AGENTS.md. Esta guía describe cómo funciona el proyecto hoy.

## 1. Datos generales
- Repositorio: https://github.com/qurum/BOTICA-LISURATAS (rama main).
- Web: https://biofarma.pythonanywhere.com (PythonAnywhere).
- Python, Flask, Jinja2, HTML, CSS y JavaScript.

## 2. Archivos
| Archivo | Función |
|---|---|
| app.py | Rutas, productos y las ocho categorías (CATEGORIES). |
| templates/index.html | Página completa, contactos flotantes y algunos estilos y scripts incrustados. |
| static/css/styles.css | Estilos generales. Los bloques finales sobrescriben a los anteriores. |
| static/css/lightbox.css | Visor y formulario de pedido (pergamino). |
| static/js/main.js | Menú, búsqueda, filtros, avisos, escena al desplazar, letras bandera y apertura de apps. |
| static/js/mejoras.js | Carrito y pedidos, animaciones (Canvas), tarjetas de servicios y selector de mapas. |
| static/js/lightbox.js | Visor de fotografías. |

La versión de caché de cada recurso está en templates/index.html: revisarla allí y subirla al cambiar el archivo.

## 3. Catálogo y categorías
- Clases usadas por los scripts: .product-card, .product-visual, .product-photo, .product-card-copy, .product-category, h3, .product-card-bottom y .product-consult.
- No quitar data-category ni data-search.
- Las tarjetas no muestran precio ni descripción; solo "Requiere receta médica" cuando la descripción en app.py menciona receta.
- #results-count y #catalog-empty están ocultos, pero main.js los usa: no borrarlos.
- Categorías (slug y foto en static/images/imagen de categoria/): medicamentos.jpg, perfumeria.webp, cosmeticos.jpg, cuidado-personal.jpg, suplementos.jpg, accesorios.webp, bebidas-energizantes.jpg y cuidado-bucal.jpg. Cada slug es el nombre del archivo sin extensión.
- CATEGORIES tiene slug, name, symbol, style e image. Los filtros se generan desde ahí.

## 4. Pedidos
- Carrito en localStorage, clave bf-pedido.
- Cada producto tiene quitar y agregar unidad, y corazones (.bf-corazones) según la cantidad. Al llegar a cero desaparece.
- El formulario exige nombre, dirección o referencia y teléfono de llamadas (7 a 15 dígitos).
- El mensaje se copia y se envía por WhatsApp o Telegram mediante window.open. Número: 51979048251 (constante TEL en mejoras.js).
- El botón del visor activa el .product-consult de la tarjeta; mejoras.js lo intercepta. No romper esa conexión.

## 5. WhatsApp y Telegram
- La plantilla y mejoras.js usan enlaces wa.me y t.me.
- El código al final de main.js los convierte en whatsapp:// y tg:// para abrir la app.
- Funcionamiento en celular: **pendiente de confirmar**.

## 6. Servicios y visor
- Las tarjetas de index.html usan static/images/medios_pago/.
- mejoras.js usa la constante FOTOS con archivos de static/images/servicios/.
- El visor usa dialog, ignora las imágenes dentro de enlaces o botones y se cierra con X o Escape.

## 7. Ubicación
- Coordenadas: -13.50910395, -72.52759765.
- location-float (index.html, href geo:) y "Cómo llegar" de Emergencias (mejoras.js) abren el mismo selector.
- Directorios: América, Rusia, China, Europa, Internacionales, Código abierto y Privacidad. Red Tor está comentado.
- Apps: Google Maps, Apple Maps, Waze, Bing Maps, Yandex Maps, 2GIS, Amap, Baidu Maps, HERE WeGo, Mapy.com, OpenStreetMap, Organic Maps, OsmAnd y CoMaps.
- Amap usa WGS84. Baidu busca por dirección, no por esas coordenadas.

## 8. Diseño vigente
- Identidad oscura con azules y neón, animaciones y pergamino en el pedido.
- Botón de ubicación: "Encuéntranos frente a la Municipalidad de Mollepata"; "Mollepata - Anta - Cusco" en naranja, rojo y negro. Fondo celeste, título rojo oscuro, borde arcoíris, "CLIC" y "AQUÍ" a los lados, y punto, cruz y corazón con onda, fuego y humo. Alto mínimo 75 px (69 px hasta 760 px, hasta 760 px la ubicación va a la izquierda, alineada abajo con WhatsApp, y Telegram queda arriba de WhatsApp); crece hacia arriba para que el texto nunca salga. "CLIC AQUÍ" cambia de colores hasta azul y solo esas palabras reaccionan a la onda.
- Bloque DISENO COLORIDO 2027: lupa, carrito, menú móvil, buscador, filtros y "Agregar al pedido".
- Bloque CARRITO DE 7 COLORES: en "Agregar al pedido" un carrito va y viene a la izquierda, gira en U, cambia entre 7 colores y lanza una onda; el fondo alterna verde limón y rosado muy claros; el carrito tiene colores intensos con halo neón.
- Texto de "Agregar al pedido" en rojo neón con borde que alterna negro y blanco.
- Bloque LETRAS BANDERA (con main.js): títulos animados.

## 9. Comprobaciones
- python3 -m py_compile app.py
- node --check static/js/main.js, mejoras.js y lightbox.js
- git diff --check
- En la web: menú, búsqueda, filtros, visor, carrito tras recargar, envío del pedido, selector de mapas y móvil.

## 10. Pendientes
- Confirmar la apertura de WhatsApp y Telegram en celular.
- index.html conserva estilos .biofarma-direccion que ya no tienen elemento: limpiar solo con autorización.
- static/images/imagenes_ubicacion/ y static/images/gif images/ están reservados y no se publican.

## Idiomas y video de fondo
- static/js/idiomas.js: botón arriba a la izquierda (es, zh, en, de, pt, no, ja, nl). Cada texto nuevo debe añadirse a su diccionario. El pedido y sus mensajes siguen en español.
- El fondo es static/videos/biofarma-fachada.mp4, creado con ffmpeg desde la foto de la fachada (y static/images/plaza.jpg si existe).
- idiomas.js traduce por coincidencia exacta del texto en español, también lo que se crea después. Los nombres de productos y el mensaje del pedido quedan en español.
- Idiomas: se añadió ruso; se traducen también selector de mapas, carrito y visor. El pie de foto del visor se oculta fuera del español.
- Idiomas añadidos: coreano, polaco, sueco, danés e islandés (textos principales; el resto en inglés, pendiente).
