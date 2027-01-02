# AGENTS.md - Reglas para trabajar en BIOFARMA

## 1. Antes de modificar
- Leer README.md, docs/CONTEXTO_PROYECTO_BIOFARMA.md y docs/GUIA_TECNICA_BIOFARMA.md.
- Revisar el código real y `git status`. Si un documento no coincide con el código, manda el código y se corrige el documento.

## 2. Avanzar, no retroceder
- No crear copias de seguridad (.bak u otras). El historial está en Git.
- No restaurar versiones anteriores: si algo falla, corregirlo sobre el código actual. Solo restaurar si el propietario lo pide.
- No restaurar textos retirados: "por confirmar", "consulta disponibilidad" en productos, descripciones de tarjetas, aviso de catálogo, contador de resultados, mensaje de categoría vacía, "También encuentras" ni los párrafos de categorías y galería.
- Conservar "Requiere receta médica" donde corresponda.

## 3. Proteger lo que funciona
- No eliminar funciones, animaciones, estilos, scripts ni imágenes sin autorización.
- Hacer cambios pequeños, sin reemplazar archivos completos ni duplicar eventos o estilos.
- Mantener compatibilidad móvil y `prefers-reduced-motion`.
- static/images/imagenes_ubicacion/ y static/images/gif images/ son recursos reservados: no publicarlos ni borrarlos.

## 4. Diseño vigente
- Botón de ubicación: "Encuéntranos frente a la Municipalidad de Mollepata", con "CLIC AQUÍ", fondo celeste, borde arcoíris y animaciones de punto, cruz y corazón.
- Bloques DISENO COLORIDO 2027 y LETRAS BANDERA de styles.css.

## 5. Ubicación y contactos
- Coordenadas: -13.50910395, -72.52759765.
- Los botones location-float y "Cómo llegar" abren el mismo selector de mapas (mejoras.js).
- No cambiar números ni contactos de WhatsApp y Telegram.
- WhatsApp y Telegram deben abrir la app (código al final de main.js). Funcionamiento en celular: pendiente de confirmar.

## 6. Pedidos y categorías
- El carrito usa localStorage `bf-pedido`, con quitar y agregar unidades y corazones.
- El pedido exige nombre, dirección o referencia y teléfono de llamadas, y los envía por WhatsApp o Telegram.
- Las ocho categorías se definen en app.py, con fotos en static/images/imagen de categoria/. Mantener el bucle Jinja2 y data-category.

## 7. Comprobar y publicar
- `python3 -m py_compile app.py`, `node --check` en los .js y `git diff --check`.
- No afirmar que algo funciona sin probarlo.
- No hacer commit ni push sin autorización, ni modificar el historial de Git.
- No usar `git add -A`: agregar los archivos uno por uno.
- Las pruebas visuales se hacen en PythonAnywhere (`git pull origin main` y Reload), no con Flask local.
- Actualizar la versión de caché en templates/index.html al cambiar CSS o JS.
- Después de cambiar la versión, comprobar con grep -n "css/" templates/index.html que sigan las líneas de styles.css y lightbox.css.
- OBLIGATORIO: documentar cada modificación en el mismo commit (guía técnica y, si cambia lo que ve el visitante, el contexto), reemplazando lo antiguo, sin apilar notas. Una tarea sin documentar no está terminada.
