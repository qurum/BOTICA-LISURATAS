# BIOFARMA - DOCUMENTACIÓN TÉCNICA DEL PROYECTO

## 1. Identificación del proyecto

Nombre: Biofarma
Repositorio: https://github.com/qurum/BOTICA-LISURATAS
Rama principal: main
Framework backend: Python Flask
Frontend: HTML, CSS y JavaScript
Plantillas: Jinja2
Despliegue: PythonAnywhere
Control de versiones: Git y GitHub
Idioma de la interfaz: Español

Este documento explica la arquitectura, funcionalidades,
dependencias y reglas de mantenimiento del proyecto.

Su objetivo es permitir que otros desarrolladores y asistentes
de inteligencia artificial comprendan el sistema antes de modificarlo.

---

## 2. REGLA PRINCIPAL DE MANTENIMIENTO

NO reconstruir la página desde cero.

NO reemplazar archivos completos sin revisar su contenido.

NO eliminar funcionalidades existentes para implementar nuevas.

NO eliminar animaciones, efectos visuales, estilos ni componentes
sin autorización expresa.

Antes de modificar cualquier archivo:

1. Leer el código existente.
2. Identificar qué función cumple.
3. Identificar qué otros archivos dependen de él.
4. Realizar una copia de seguridad cuando el cambio sea importante.
5. Aplicar cambios pequeños y específicos.
6. Verificar que las funcionalidades anteriores continúen funcionando.

Prioridad: conservar todo lo existente y mejorar progresivamente.

---

## 3. ESTRUCTURA DEL PROYECTO

### Backend

app.py

Archivo principal de Python Flask.

Responsabilidades:
- Inicializar la aplicación.
- Configurar las rutas.
- Preparar información para las plantillas.
- Gestionar los productos y categorías.
- Renderizar la página principal.

No modificar sin revisar primero las rutas y variables
que utilizan las plantillas.

### Plantillas

templates/index.html

Plantilla principal de la página.

Contiene:
- Cabecera y navegación.
- Presentación de Biofarma.
- Tarjetas de servicios.
- Categorías.
- Catálogo de productos.
- Fotografías.
- Sección informativa.
- Pie de página.
- Contactos flotantes.
- Referencias a archivos CSS y JavaScript.

Utiliza sintaxis Jinja2.

Las variables dinámicas no deben convertirse en texto estático.

### Estilos principales

static/css/styles.css

Hoja de estilos principal.

Contiene:
- Diseño general.
- Colores.
- Tipografía.
- Diseño adaptable a móviles.
- Tarjetas de servicios.
- Tarjetas de productos.
- Animaciones y transiciones.
- Navegación.
- Botones.

No sustituir esta hoja de estilos por una versión simplificada.

### Estilos del visor

static/css/lightbox.css

Contiene los estilos del ampliador de fotografías.

Incluye:
- Ventana de ampliación.
- Imagen completa.
- Botón de cierre.
- Pantalla completa.
- Botón AGREGAR AL PEDIDO.
- Adaptación a dispositivos móviles.

También contiene estilos visuales del formulario de pedidos:
- Apariencia de pergamino.
- Bordes envejecidos.
- Campos de formulario.
- Botones de contacto.
- Botón de quitar productos.

### JavaScript principal

static/js/main.js

Gestiona funcionalidades generales:

- Menú móvil.
- Búsqueda.
- Filtros de productos.
- Actualización de resultados.
- Notificaciones.
- Efectos relacionados con el desplazamiento.

No sustituirlo por el sistema de pedidos.

### JavaScript de animaciones y pedidos

static/js/mejoras.js

ARCHIVO MUY IMPORTANTE.

Contiene funcionalidades personalizadas desarrolladas
progresivamente para Biofarma.

#### Animaciones

- Bordes neón.
- Vehículos animados.
- Cohetes.
- Estelas.
- Partículas.
- Estación espacial.
- Animaciones de tarjetas.
- Efectos visuales sobre productos y categorías.

Utiliza Canvas, IntersectionObserver y requestAnimationFrame.

#### Sistema de pedidos

También gestiona:

- Carrito de compras.
- Agregar productos.
- Quitar unidades.
- Guardar el carrito en localStorage.
- Mostrar confirmación.
- Solicitar nombre del cliente.
- Solicitar dirección o referencia.
- Preparar mensajes de pedido.
- Confirmar por WhatsApp.
- Confirmar por Telegram.

La clave utilizada para persistir el carrito es:

bf-pedido

No crear un segundo carrito sin una necesidad justificada.

No eliminar ni reemplazar mejoras.js para modificar el diseño
del formulario.

### Ampliador de imágenes

static/js/lightbox.js

Gestiona el visor de fotografías.

Funciones:

- Detectar imágenes de main.
- Abrir fotografías ampliadas.
- Mostrar imágenes completas.
- Cerrar el visor.
- Activar pantalla completa.
- Identificar productos asociados a fotografías.
- Mostrar el botón AGREGAR AL PEDIDO.

IMPORTANTE:

El botón grande AGREGAR AL PEDIDO utiliza el botón
.product-consult de la tarjeta del producto.

Esto permite reutilizar el sistema de pedidos existente
de mejoras.js.

Flujo:

1. El cliente hace clic en la imagen.
2. Se abre el visor.
3. Se muestra la fotografía y el nombre del producto.
4. El cliente pulsa AGREGAR AL PEDIDO.
5. lightbox.js identifica la tarjeta .product-card.
6. Busca su botón .product-consult.
7. Ejecuta trigger.click().
8. mejoras.js detecta el clic.
9. El producto se agrega al carrito.
10. Se abre el formulario de confirmación.
11. El visor se cierra.

No eliminar esta conexión.

---

## 4. CATÁLOGO DE PRODUCTOS

El catálogo está construido mediante Jinja2 en index.html.

Cada producto utiliza:

.product-card

Dentro contiene:

.product-visual
.product-card-copy
.product-category
h3
.product-card-bottom
.product-consult

La fotografía utiliza:

.product-photo

El nombre del producto se encuentra en h3.

La tarjeta contiene los datos dinámicos de producto.

No cambiar las clases anteriores sin comprobar las dependencias
en main.js, lightbox.js y mejoras.js.

---

## 5. SISTEMA DE PEDIDOS

El sistema actual utiliza localStorage.

Nombre de almacenamiento:

bf-pedido

El carrito conserva los productos y sus cantidades.

El sistema permite:

- Agregar productos.
- Aumentar cantidades.
- Quitar una unidad.
- Eliminar productos cuando su cantidad llega a cero.
- Guardar el pedido.
- Recuperar el pedido.
- Mostrar el formulario.

El formulario solicita:

- Nombre.
- Dirección o referencia.

Antes de confirmar, valida que ambos campos tengan contenido
y que exista al menos un producto.

Los mensajes se preparan con los productos y cantidades.

### WhatsApp

Se utiliza una dirección basada en:

https://wa.me/

El número configurado en mejoras.js es:

51979048251

No cambiar el número sin autorización.

### Telegram

Se utiliza el enlace configurado en mejoras.js.

No cambiar el contacto sin autorización.

IMPORTANTE:

Los botones grandes y pequeños de pedido deben utilizar
el mismo sistema de pedidos.

No duplicar la lógica de almacenamiento ni de confirmación.

---

## 6. DISEÑO Y EXPERIENCIA VISUAL

Biofarma utiliza una identidad visual tecnológica.

Características existentes:

- Fondo oscuro.
- Tonos azules.
- Verde neón.
- Animaciones.
- Bordes luminosos.
- Tarjetas interactivas.
- Elementos móviles.

También se ha incorporado una identidad visual de pergamino
para la confirmación de pedidos.

La intención es combinar:

- Tecnología y estilo gamer.
- Colores neón.
- Apariencia de papel antiguo.
- Bordes envejecidos.
- Tipografía de estilo clásico.
- Botones modernos de WhatsApp y Telegram.

Los cambios deben mantener coherencia con esta identidad.

---

## 7. ARCHIVOS QUE DEBEN PROTEGERSE

Especial atención a:

- app.py
- templates/index.html
- static/css/styles.css
- static/css/lightbox.css
- static/js/main.js
- static/js/mejoras.js
- static/js/lightbox.js

No borrar archivos auxiliares ni imágenes sin comprobar
si están siendo utilizados.

No eliminar scripts de animación.

No modificar rutas de fotografías sin verificar que los archivos
existan en static/images/.

---

## 8. CÓMO AGREGAR UNA NUEVA FUNCIONALIDAD

Procedimiento obligatorio:

1. Revisar el código relacionado.
2. Identificar el archivo responsable.
3. Revisar las clases y eventos existentes.
4. Evitar duplicar funciones.
5. Añadir cambios pequeños.
6. Mantener compatibilidad móvil.
7. Mantener las animaciones.
8. Comprobar que los botones funcionen.
9. Revisar errores de JavaScript.
10. Documentar la modificación.

Si una funcionalidad ya existe, mejorarla en lugar de duplicarla.

---

## 9. COMPROBACIONES ANTES DE PUBLICAR

Desde la máquina local:

### Python

python3 -m py_compile app.py

### Git

git diff --check

### JavaScript

Si Node.js está instalado:

node --check static/js/main.js
node --check static/js/mejoras.js
node --check static/js/lightbox.js

### Referencias

Comprobar que los archivos CSS y JS estén correctamente
referenciados en templates/index.html.

Comprobar que las versiones de caché se hayan actualizado
cuando corresponda.

---

## 10. PUBLICACIÓN

Repositorio:

https://github.com/qurum/BOTICA-LISURATAS

Rama principal:

main

Procedimiento habitual:

git status

git diff --check

git add ARCHIVOS_MODIFICADOS

git commit -m "Descripción de los cambios"

git push origin main

Después:

1. Entrar a PythonAnywhere.
2. Actualizar los archivos si el despliegue no los sincroniza.
3. Entrar a la pestaña Web.
4. Pulsar Reload.
5. Recargar el navegador con Ctrl + Shift + R.
6. Probar las funcionalidades modificadas.

No publicar cambios sin verificar.

---

## 11. PRUEBAS FUNCIONALES

Después de modificar el sistema, comprobar:

### Página principal
- Carga correctamente.
- Navegación.
- Menú móvil.
- Enlaces.

### Servicios
- Fotografías.
- Animaciones.
- Enlaces de contacto.

### Catálogo
- Fotografías completas.
- Búsqueda.
- Filtros.
- Categorías.
- Botones de pedido.

### Visor
- Abrir imágenes.
- Cerrar imágenes.
- Pantalla completa.
- Botón grande AGREGAR AL PEDIDO.

### Carrito
- Agregar productos.
- Agregar varios productos.
- Quitar unidades.
- Conservar cantidades.
- Recuperar el carrito.

### Confirmación
- Nombre.
- Dirección.
- Validaciones.
- WhatsApp.
- Telegram.

### Diseño adaptable
- Escritorio.
- Tabletas.
- Celulares.

---

## 12. INFORMACIÓN PARA NUEVAS INTELIGENCIAS ARTIFICIALES

Antes de empezar a trabajar:

1. Leer AGENTS.md.
2. Leer este documento.
3. Examinar git status.
4. Revisar los archivos que intervienen en la tarea.
5. No asumir que un archivo está vacío o que no tiene funciones.
6. No reconstruir funcionalidades existentes.
7. Explicar qué archivos se van a modificar.
8. Mantener las funciones anteriores.
9. Entregar comandos verificables.
10. Documentar las nuevas funcionalidades.

Si existe una contradicción entre esta documentación
y el código actual, revisar el código y actualizar el documento.

No inventar funcionalidades ni afirmar que una prueba pasó
sin haberla ejecutado.

---

## 13. HISTORIAL DE MEJORAS

Registrar aquí las modificaciones importantes.

### Visor de fotografías
Se incorporó un visor independiente para ampliar fotografías
de la página.

### Integración con pedidos
Se conectó el botón grande del visor con el botón pequeño
.product-consult.

Ambos utilizan el sistema de pedidos de mejoras.js.

### Confirmación visual
Se incorporó una apariencia de pergamino al formulario
de confirmación.

### Diseño de botones
Se incorporaron efectos neón y animaciones para los botones
de eliminación y contacto.

---

## 14. OBJETIVO GENERAL

Mantener una web de farmacia moderna, atractiva, rápida,
adaptable a móviles y fácil de mantener.

Cada mejora debe respetar el trabajo anterior.

La prioridad es la estabilidad, la conservación de funcionalidades
y la evolución progresiva del proyecto.


---

## MEJORA: FOTOGRAFIAS EN CATEGORIAS

### Ubicación de las imágenes

Todas las fotografías de categorías se mantienen en:

`static/images/imagen de categoria/`

No mover ni renombrar estos archivos sin actualizar sus referencias.

### Correspondencia entre categorías e imágenes

| Slug | Nombre | Archivo |
|---|---|---|
| medicamentos | Medicamentos | medicamentos.jpg |
| perfumeria | Perfumería | perfumeria.webp |
| cosmeticos | Cosméticos | cosmeticos.jpg |
| cuidado-personal | Cuidado personal | cuidado-personal.jpg |
| suplementos | Suplementos | suplementos.jpg |
| accesorios | Accesorios | accesorios.webp |
| bebidas-energizantes | Bebidas energizantes | bebidas-energizantes.jpg |
| cuidado-bucal | Cuidado bucal | cuidado-bucal.jpg |

### Implementación

`app.py`:
- CATEGORIES contiene ocho categorías.
- Cada categoría incorpora la propiedad image.
- El slug identifica la categoría utilizada por los filtros.

`templates/index.html`:
- Las tarjetas siguen generándose mediante Jinja2.
- La fotografía utiliza category.image.
- La URL se genera mediante url_for('static', ...).
- Los enlaces y data-category originales se conservan.
- Las imágenes tienen carga diferida y alt vacío porque son decorativas.

`static/css/styles.css`:
- La imagen ocupa el fondo de la tarjeta.
- Se utiliza object-fit: cover.
- Una capa degradada mejora la lectura del texto.
- Se conserva la identidad oscura y verde neón.
- El efecto hover amplía suavemente la fotografía.
- Se incluyen reglas para móviles y movimiento reducido.

### Integración con Lightbox

`static/js/lightbox.js` no requiere modificaciones.

El visor ignora imágenes contenidas dentro de enlaces mediante la comprobación de `image.closest("a, button")`.

Por tanto, las fotografías de categorías conservan su navegación al catálogo y no interfieren con el sistema de pedidos.

### Filtros

Los botones de filtros se generan a partir de CATEGORIES.
La nueva categoría utiliza el slug cuidado-bucal.

Los productos deben utilizar ese mismo valor en su propiedad category para aparecer al seleccionar el filtro.

No crear un segundo sistema de filtros.

### Mantenimiento para futuras IA

- No mover las imágenes de su directorio.
- No reemplazar los nombres por rutas absolutas.
- No eliminar propiedades image de CATEGORIES.
- No duplicar tarjetas de categorías en HTML.
- Mantener la generación dinámica mediante Jinja2.
- Mantener los filtros y enlaces existentes.
- No modificar el carrito ni las funciones de pedidos para cambiar fotografías.
- Comprobar la existencia de los ocho archivos antes de publicar.
- Documentar futuras incorporaciones en esta sección.

### Pruebas posteriores

- Comprobar que las ocho imágenes carguen.
- Comprobar las ocho tarjetas en escritorio.
- Comprobar la cuadrícula en móviles.
- Comprobar los filtros de categorías.
- Comprobar la navegación al catálogo.
- Comprobar que el carrito y Lightbox de productos sigan funcionando.
- Ejecutar py_compile y git diff --check.

---

## 15. INCORPORACIÓN DE FOTOGRAFÍAS A LAS CATEGORÍAS

Se incorporaron fotografías a las ocho categorías del catálogo.

### Backend: app.py

Cada elemento de CATEGORIES contiene la propiedad image,
que identifica el archivo correspondiente.

Se mantienen los siguientes campos:

- slug
- name
- symbol
- style
- image

### Plantilla: templates/index.html

La sección category-grid conserva el bucle Jinja2.

Las tarjetas mantienen:

- category.style
- category.slug
- category.name
- category.symbol
- category.image

La imagen utiliza url_for('static') y carga diferida.

### Fotografías

Directorio:

static/images/imagen de categoria/

Archivos:

- medicamentos.jpg
- perfumeria.webp
- cosmeticos.jpg
- cuidado-personal.jpg
- suplementos.jpg
- accesorios.webp
- bebidas-energizantes.jpg
- cuidado-bucal.jpg

Los ocho archivos fueron comprobados mediante test -f
y mediante la revisión del contenido del directorio.

Tamaño aproximado del directorio: 388 KB.

### CSS: static/css/styles.css

Se incorporaron estilos específicos para category-image:

- Posicionamiento absoluto.
- Cobertura completa de la tarjeta.
- object-fit: cover.
- Opacidad visual.
- Transición de imagen.
- Efecto hover con ampliación.
- Adaptación a móviles.
- Compatibilidad con prefers-reduced-motion.

Se conservaron los estilos y animaciones anteriores.

### Funcionalidades conservadas

- Filtrado de categorías.
- Navegación al catálogo.
- Búsqueda de productos.
- Sistema de pedidos.
- Lightbox.
- Animaciones existentes.

No se modificaron las funciones del carrito.

---

## 16. AUDITORÍA DE CAMBIOS Y COMPROBACIONES

### Comandos ejecutados

git status --short

git diff --stat

git diff --numstat

git diff --check

python3 -m py_compile app.py

du -sh static/images/*

find "static/images/imagen de categoria" -maxdepth 1 -type f -printf '%f\n'

find "static/images/imagenes_ubicacion" -type f | wc -l

grep -Rni "imagen de categoria" app.py templates static/css/styles.css

### Resultados

- La compilación de app.py terminó correctamente.
- git diff --check terminó correctamente.
- Las ocho fotografías de categorías existen.
- Las referencias de imágenes en HTML fueron comprobadas.
- Los estilos de las fotografías fueron comprobados.
- No se detectaron errores en las comprobaciones ejecutadas.

### Recursos pendientes

Directorio:

static/images/imagenes_ubicacion/

Contiene cinco archivos relacionados con Mr. Bean.
Su tamaño aproximado es de 80 MB.

Estos archivos están reservados para futuras funcionalidades.
Actualmente no se incorporarán a la publicación del sitio.

No eliminarlos.

La carpeta static/images/gif images/ también contiene
recursos reservados para trabajos posteriores.

### Estado de Git

Los archivos modificados y los directorios nuevos fueron
identificados mediante git status --short.

No se ha autorizado todavía realizar commit ni push.

### Flujo de publicación

1. Terminar la revisión local.
2. Revisar git diff.
3. Revisar git diff --check.
4. Seleccionar únicamente los archivos que deben publicarse.
5. Subir los cambios a GitHub con autorización.
6. Actualizar la aplicación en PythonAnywhere.
7. Recargar la web y comprobar visualmente las categorías.

No ejecutar flask --app app run --debug como procedimiento
de prueba local. La comprobación visual se realizará
directamente en la web oficial alojada en PythonAnywhere.

---

## 17. INSTRUCCIÓN PARA FUTURAS IA

Antes de continuar:

1. Leer AGENTS.md.
2. Leer docs/CONTEXTO_PROYECTO_BIOFARMA.md.
3. Leer esta guía técnica.
4. Revisar el estado actual de Git.
5. Consultar esta auditoría antes de repetir comprobaciones.
6. No volver a preguntar por información que ya está documentada.

Continuar desde el estado real del repositorio.
No repetir tareas ya completadas ni modificar funcionalidades
que no estén relacionadas con el trabajo pendiente.

## BOTÓN FLOTANTE DE UBICACIÓN NEÓN OCEÁNICO

### Ubicación y comportamiento
El botón permanece visible durante todo el recorrido de la página.
Está situado a la izquierda de Telegram, y Telegram a la izquierda
de WhatsApp. Los tres forman una única fila flotante.

### Diseño visual
- Fondo celeste con detalles de burbujas.
- Texto principal verde neón brillante.
- Dirección secundaria amarilla.
- Bordes luminosos.
- Animación cíclica de tres símbolos rojos:
  1. Punto rojo.
  2. Cruz roja.
  3. Corazón rojo.
- Diseño adaptable a dispositivos móviles.
- Compatibilidad con prefers-reduced-motion.

### Archivos responsables
- templates/index.html: estructura del componente.
- static/css/styles.css: estilos, dimensiones y animaciones.

### Mantenimiento
- No duplicar el componente.
- No recuperar el antiguo bloque BOTON FLOTANTE DE UBICACION BIOFARMA.
- Mantener una sola implementación BIOFARMA - UBICACION OCEANICA NEON.
- No modificar los enlaces de WhatsApp y Telegram.
- Mantener el orden ubicación, Telegram y WhatsApp.

### Comprobaciones realizadas
- git diff --check: correcto.
- python3 -m py_compile app.py: correcto.
- Diseño oceánico presente: correcto.
- Animación del punto: correcta.
- Animación de la cruz: correcta.
- Animación del corazón: correcta.
- Diseño adaptable: correcto.
- prefers-reduced-motion: correcto.
- Elementos HTML de las tres animaciones: correctos.
- Enlace de WhatsApp conservado: correcto.
- Enlace de Telegram conservado: correcto.

Resultado: 11 comprobaciones funcionales y estructurales correctas.
La visualización del nuevo diseño también fue probada en la web
publicada en PythonAnywhere.


### Actualización: enlace directo a Google Maps

**Fecha:** 31/12/2026

Se actualizó el botón flotante de ubicación de Biofarma
para abrir directamente la ubicación del establecimiento
en Google Maps.

**Coordenadas definitivas:**
- Latitud: -13.50910395
- Longitud: -72.52759765

**Enlace de Google Maps:**
https://www.google.com/maps?q=-13.50910395,-72.52759765

**Implementación:**
- Archivo modificado: templates/index.html.
- El componente location-float utiliza ahora una etiqueta HTML <a>.
- Se incorpora href con las coordenadas definitivas.
- Se conserva target="_blank".
- Se conserva rel="noopener noreferrer".
- Se mantiene el diseño visual Neón Oceánico.
- Se conserva la animación del punto, la cruz y el corazón.
- Se mantiene el orden: ubicación, Telegram y WhatsApp.

**Limpieza del pie de página:**
- Se eliminó el bloque HTML .biofarma-direccion.
- La dirección ya no aparece duplicada en el pie de página.
- Los antiguos selectores CSS .biofarma-direccion permanecen
  en templates/index.html y quedan pendientes de evaluación
  para una futura limpieza, sin afectar esta implementación.

**Integridad de otras funcionalidades:**
- WhatsApp: conservado sin modificaciones.
- Telegram: conservado sin modificaciones.
- CSS principal: sin modificaciones en este cambio.
- Diseño adaptable: conservado.

**Publicación y verificación:**
- Commit Git: 7348b06.
- Rama: main.
- GitHub: cambios enviados correctamente.
- PythonAnywhere: actualización publicada y funcionamiento
  comprobado en la página oficial.

**Resultado:** botón flotante conectado a Google Maps,
con ubicación central definitiva y sin dirección HTML duplicada
en el pie de página.


---

### Actualización: botón Cómo llegar de Emergencias

Fecha: 31/12/2026.

El botón de ubicación de la tarjeta Emergencias
se genera dinámicamente desde:

- static/js/mejoras.js

El enlace utiliza:

https://www.google.com/maps?q=-13.50910395,-72.52759765

Las coordenadas deben coincidir con las del botón
flotante location-float de templates/index.html.

No modificar los enlaces de WhatsApp ni Telegram
al mantener este componente.

La plantilla utiliza mejoras.js?v=9 para actualizar
la caché del navegador.


---

### Ubicación mediante esquema geográfico geo:

Fecha: 31/12/2026.

Los botones location-float y Cómo llegar de Emergencias
utilizan la misma URI geográfica:

geo:-13.50910395,-72.52759765

Archivos responsables:
- templates/index.html
- static/js/mejoras.js

El esquema geo: permite que los sistemas compatibles
seleccionen una aplicación de mapas instalada.

La compatibilidad depende del dispositivo y sus aplicaciones.
La plantilla utiliza mejoras.js?v=10.

No modificar WhatsApp, Telegram ni los estilos existentes.


---

### Selector universal de aplicaciones de mapas

Fecha: 31/12/2026.

Implementación vigente del sistema de ubicación BIOFARMA.

Archivos:
- static/js/mejoras.js
- static/css/styles.css
- templates/index.html

Funcionamiento:
1. El usuario pulsa Encuéntranos o Cómo llegar.
2. JavaScript intercepta el enlace.
3. Se muestra el panel manual mediante dialog.showModal().
4. El usuario elige una aplicación.
5. Se abre el destino correspondiente.

Aplicaciones:
- Apple Maps: destino mediante coordenadas.
- Google Maps: navegación mediante coordenadas.
- Waze: navegación mediante coordenadas.
- Amap: marcador con coordenadas WGS84.
- Baidu Maps: búsqueda de BIOFARMA por dirección.
- OpenStreetMap: ubicación mediante coordenadas.
- Mapas del dispositivo: URI geo:.

Coordenadas:
- MAP_LAT = -13.50910395
- MAP_LON = -72.52759765

La URI geo: se construye a partir de estas coordenadas.

La compatibilidad de enlaces externos depende del sistema,
del navegador y de las aplicaciones instaladas.

La plantilla utiliza:
<script src="/static/js/mejoras.js?v=12" defer></script>

No modificar WhatsApp, Telegram ni los estilos existentes
del diseño Neón Oceánico al mantener el selector.

---

## SELECTOR INTERNACIONAL DE MAPAS

Implementado en:
- static/js/mejoras.js: lógica y directorios.
- static/css/styles.css: estilos.
- templates/index.html: carga del JavaScript.

El selector utiliza un elemento dialog y permite navegar
entre directorios y aplicaciones cartográficas.

Directorios: América, Rusia, China, Europa, Internacionales,
Código abierto y Privacidad.

Red Tor está temporalmente comentado y no aparece en pantalla.

Coordenadas BIOFARMA:
- Latitud: -13.50910395
- Longitud: -72.52759765

Aplicaciones: Google Maps, Apple Maps, Waze, Bing Maps,
Yandex Maps, 2GIS, Amap, Baidu Maps, HERE WeGo,
Mapy.com, OpenStreetMap, Organic Maps, OsmAnd y CoMaps.

Algunos enlaces utilizan el esquema geo: del dispositivo.
No confundirlos con integraciones web directas.

La versión actual conocida de mejoras.js es v=14.

No reemplazar mejoras.js completo: también contiene
animaciones y el sistema de pedidos.

---

## BOTÓN DE UBICACIÓN: DISEÑO VIGENTE (01/01/2027)

Reemplaza el texto y diseño anteriores del botón location-float.

- Texto: "Encuéntranos frente a la Municipalidad de Mollepata" y "Mollepata - Anta - Cusco" (naranja, rojo, negro).
- Fondo celeste sólido, título rojo oscuro, borde arcoíris animado.
- "CLIC" a la izquierda y "AQUÍ" a la derecha, en azul fuerte.
- Punto, cruz y corazón se hinchan con onda roja; borde rojo, y fuego y humo con la cruz.
- Altura: 75 px en escritorio y 69 px en pantallas de hasta 760 px, donde ocupa su propia fila sobre Telegram y WhatsApp.
- Respeta prefers-reduced-motion.

Archivos: templates/index.html y static/css/styles.css (bloques finales; los posteriores sobrescriben a los anteriores).
Caché: styles.css?v=13. mejoras.js sigue en v=14.
Coordenadas, selector de mapas, WhatsApp y Telegram: sin cambios.

## DISEÑO VIGENTE 2027 (no volver a la versión anterior)

- Lupa, carrito, menú móvil, buscador, filtros y "Agregar al pedido" usan el bloque DISENO COLORIDO 2027 al final de styles.css.
- Retirados por decisión del propietario: aviso de catálogo referencial, contador de resultados, mensaje de categoría vacía, texto de la galería, "Precio por confirmar", "Disponibilidad por confirmar" y "Consulta disponibilidad." en las tarjetas. No restaurarlos. Esto reemplaza la indicación anterior sobre mostrar el aviso de stock.
- #results-count y #catalog-empty siguen en el HTML (ocultos) porque main.js los usa.
- No crear archivos .bak; el historial está en Git.

- Las tarjetas de productos no muestran descripciones, solo "Requiere receta médica" cuando corresponde. No restaurarlas.

- Retirados el bloque "También encuentras" y el párrafo de la sección de categorías. No restaurarlos.
- Títulos con efecto bandera (main.js y bloque LETRAS BANDERA de styles.css).

## REGLAS VIGENTES 2027 (prevalecen sobre cualquier documento o sección anterior)

- No restaurar textos retirados: "por confirmar", "consulta disponibilidad" en productos, descripciones de tarjetas, aviso de catálogo, contador de resultados, mensaje de categoría vacía, "También encuentras" ni los párrafos de categorías y galería.
- Conservar "Requiere receta médica" donde corresponda.
- Conservar el diseño actual: botón de ubicación, bloques DISENO COLORIDO 2027 y LETRAS BANDERA. No quitar ni simplificar estilos o animaciones sin autorización del propietario.
- No volver a versiones anteriores ni crear archivos .bak.
- WhatsApp y Telegram deben abrir la app (código al final de main.js). Funcionamiento en celular: pendiente de confirmar.
- El código actual tiene prioridad sobre el historial.

## PEDIDOS: DATOS VIGENTES
El formulario pide nombre, dirección o referencia y teléfono (7 a 15 dígitos). El carrito (clave bf-pedido, en mejoras.js) permite agregar y quitar unidades. No eliminar estas funciones.

## CARRITO Y FOTOS DE SERVICIOS
- Cada producto del pedido muestra corazones (clase bf-corazones) según sus unidades, con botones para quitar y agregar.
- mejoras.js usa la constante FOTOS con archivos de static/images/servicios/. Las tarjetas de index.html usan static/images/medios_pago/.
