# GUIA TECNICA - BIOFARMA MOLLEPATA

## 1. Objetivo del proyecto

Biofarma es una web de farmacia y servicios ubicada en
Mollepata, provincia de Anta, departamento de Cusco, Perú.

La web permite:
- Mostrar productos farmacéuticos.
- Buscar y filtrar productos por categorías.
- Consultar disponibilidad.
- Agregar productos a un pedido.
- Gestionar el carrito.
- Confirmar pedidos mediante WhatsApp o Telegram.
- Mostrar servicios adicionales de la botica.
- Consultar la ubicación del establecimiento.

IMPORTANTE:
Los precios y la disponibilidad se consultan con la botica.
El catálogo no debe presentarse como confirmación de stock.

## 2. Tecnologías

- Python.
- Flask.
- HTML.
- CSS.
- JavaScript.
- Jinja2.
- LocalStorage.
- Git y GitHub.
- PythonAnywhere para alojamiento.

## 3. Estructura principal

### app.py
Archivo principal de Python y Flask.
Gestiona la aplicación, las rutas, los productos y los
datos que se entregan a las plantillas.

### templates/index.html
Plantilla principal de la página.
Contiene:
- Encabezado y navegación.
- Presentación de Biofarma.
- Catálogo de productos.
- Servicios.
- Dirección y pie de página.
- Referencias a hojas CSS y archivos JavaScript.

### static/css/styles.css
Estilos generales:
- Diseño de la página.
- Colores.
- Navegación.
- Catálogo.
- Tarjetas.
- Adaptación a móviles.
- Servicios y botones.

### static/css/lightbox.css
Estilos del visor de fotografías.
Define la ventana de ampliación, botones y adaptación móvil.

### static/js/main.js
JavaScript principal:
- Menú móvil.
- Notificaciones.
- Búsqueda del catálogo.
- Filtros por categoría.
- Contador de resultados.
- Animación de escena mediante desplazamiento.
- Actualización del año.

### static/js/mejoras.js
Archivo de mejoras adicionales.

Contiene:
- Personalización visual de tarjetas.
- Fotografías de servicios.
- Animaciones decorativas.
- Elementos visuales de categorías.
- Gestión del pedido.
- Carrito con cantidades.
- Eliminación de unidades.
- Confirmación por WhatsApp.
- Confirmación por Telegram.

El número de teléfono y los enlaces de contacto deben
mantenerse coherentes con la configuración de la aplicación.

### static/js/lightbox.js
Visor de fotografías:
- Detecta imágenes dentro de main.
- Permite ampliar fotografías.
- Permite cerrar el visor.
- Permite navegar mediante teclado.
- Recupera el foco al cerrar.

## 4. Sistema de pedidos

El sistema principal de pedidos se encuentra en mejoras.js.

### Funcionamiento

1. El cliente selecciona un producto.
2. Pulsa Agregar al pedido.
3. El producto se incorpora al carrito.
4. Se actualiza la cantidad almacenada.
5. Se muestra el panel de confirmación.
6. El cliente introduce su nombre.
7. Introduce su dirección o referencia.
8. Selecciona WhatsApp o Telegram.
9. Se prepara el mensaje con los productos y datos.

### Persistencia

El carrito utiliza LocalStorage con la clave:

bf-pedido

Esto permite conservar los productos entre recargas
del navegador.

### Botones importantes

- Agregar al pedido.
- Quitar uno.
- Ver mi pedido.
- Confirmar por WhatsApp.
- Confirmar por Telegram.
- Cerrar.

IMPORTANTE:
El botón de agregar debe abrir el panel de confirmación.
No debe limitarse a cerrar el visor de imágenes.

Cualquier modificación debe comprobar ambos accesos:
- Botón principal de agregar.
- Botón pequeño de agregar en la tarjeta.

## 5. Catálogo

El catálogo se genera mediante Jinja2 desde index.html.

Cada producto utiliza:
- Nombre.
- Categoría.
- Marca.
- Descripción.
- Imagen o símbolo.
- Términos de búsqueda.

La búsqueda y los filtros se gestionan en main.js.

No eliminar los atributos data-category ni data-search
sin revisar sus dependencias.

## 6. Visor de fotografías

El visor se implementa mediante lightbox.js y lightbox.css.

Actualmente utiliza un elemento dialog.

Antes de cambiarlo, comprobar:
- Apertura de imágenes.
- Cierre mediante X.
- Cierre con Escape.
- Recuperación del foco.
- Compatibilidad móvil.
- Compatibilidad con los botones del pedido.

Evitar conflictos entre el visor y mejoras.js.

## 7. Servicios adicionales

Las tarjetas de servicios se personalizan en mejoras.js.

Incluyen servicios como:
- Agente BCP.
- Pagos de agua y luz.
- Delivery.
- Emergencias.
- Ofertas.

Las fotografías se guardan en:

static/images/servicios/

Los nombres de las fotografías se configuran en FOTOS
dentro de mejoras.js.

## 8. Contactos

La web dispone de canales de contacto:
- WhatsApp.
- Telegram.
- Ubicación en Google Maps.

Los enlaces deben conservarse funcionales.
No inventar números ni direcciones.

## 9. Archivos y versiones de caché

index.html utiliza parámetros de versión en los recursos.

Ejemplo:

styles.css?v=6
main.js?v=3
lightbox.css?v=2
lightbox.js?v=2
mejoras.js?v=6

Cuando se modifica un recurso estático, actualizar
su versión correspondiente en index.html para evitar
que el navegador utilice una copia antigua.

Verificar siempre las versiones reales antes de cambiarlas.

## 10. Entorno de desarrollo

Repositorio:

https://github.com/qurum/BOTICA-LISURATAS

Rama principal:

main

Alojamiento:

PythonAnywhere.

Hay que distinguir entre:

### Máquina local
Directorio habitual:

~/github/BOTICA-LISURATAS

Aquí se realizan modificaciones, pruebas y commits.

### PythonAnywhere
Es el entorno de alojamiento.

Los cambios deben llegar al servidor mediante el
procedimiento de despliegue correspondiente.

Después de actualizar los archivos Python, comprobar
si es necesario recargar la aplicación web desde
el panel de PythonAnywhere.

## 11. Comprobaciones antes de publicar

Ejecutar desde la raíz del proyecto:

```bash
python3 -m py_compile app.py
git diff --check
git status
```

Para revisar referencias:

```bash
grep -nE "stylesheet|script src" templates/index.html
```

Para comprobar funciones:

```bash
grep -RniE "pedido|lightbox|whatsapp|telegram" \
templates static/js static/css
```

Si Node.js está instalado:

```bash
node --check static/js/main.js
node --check static/js/mejoras.js
node --check static/js/lightbox.js
```

Si Node.js no está instalado, no afirmar que
las comprobaciones JavaScript se ejecutaron.

## 12. Reglas para futuras IA

1. Leer primero AGENTS.md.
2. Leer esta guía técnica.
3. Leer README.md.
4. Revisar el código real antes de modificarlo.
5. No asumir que la documentación sustituye al código.
6. No borrar funciones existentes sin autorización.
7. No duplicar eventos JavaScript.
8. No romper el carrito ni el almacenamiento local.
9. No cambiar números de contacto arbitrariamente.
10. Mantener el diseño adaptable a móviles.
11. Respetar accesibilidad y navegación por teclado.
12. Comprobar los cambios antes de publicarlos.
13. Actualizar esta guía cuando cambie la arquitectura.
14. Explicar qué archivos fueron modificados.

## 13. Mejoras futuras

Las siguientes ideas no deben considerarse funcionalidades
ya implementadas:

- Administración de productos.
- Gestión de stock real.
- Precios actualizados.
- Base de datos de pedidos.
- Historial de clientes.
- Panel administrativo.
- Integración de pagos.
- Estadísticas de ventas.

Antes de desarrollar cualquiera de ellas, revisar
la arquitectura actual y proponer una implementación
compatible con Flask.

## 14. Principio fundamental

Biofarma debe evolucionar sin perder las funciones
que ya están operativas.

Toda IA que trabaje en este repositorio debe comprender
primero cómo funciona el código existente y después
realizar modificaciones pequeñas, verificables y seguras.

## 15. Actualización del carrito: corazones y unidades

Se incorporó una función para modificar las cantidades
desde el panel de confirmación del pedido.

### Botón Agregar uno

Cada producto tiene dos controles:
- Quitar uno.
- Agregar uno.

El botón Agregar uno utiliza un diseño inspirado en
el Chapulín Colorado, con iconografía de saltamontes
y corazón rojo.

### Contador de corazones

La cantidad de corazones representa las unidades
actuales de cada producto.

Ejemplos:
- 1 unidad: ❤️
- 2 unidades: ❤️❤️
- 3 unidades: ❤️❤️❤️

### Comportamiento

- Agregar uno incrementa una unidad.
- Quitar uno reduce una unidad.
- Si llega a cero, el producto desaparece.
- Se actualiza el contador del carrito.
- Se guarda la modificación en LocalStorage.
- Se vuelve a representar el panel de pedido.

La implementación está en static/js/mejoras.js.

Los estilos se incorporan al bloque CSS dinámico
que genera ese mismo archivo.

La versión de caché correspondiente en index.html
debe actualizarse cuando se modifique mejoras.js.

## 16. Datos de contacto del cliente en pedidos

El panel Confirma tu pedido solicita tres datos:

1. Nombre completo.
2. Dirección o referencia.
3. Teléfono de contacto para llamadas.

El teléfono es un dato independiente del número
utilizado por WhatsApp.

Su finalidad es permitir que Biofarma pueda llamar
al cliente cuando necesite coordinar el pedido.

### Validaciones

- Los tres campos son obligatorios.
- El teléfono debe contener entre 7 y 15 dígitos.
- Se admiten formatos con espacios, paréntesis,
  guiones y prefijo internacional.

### Mensaje de confirmación

Los datos se incorporan al mensaje preparado
para WhatsApp y Telegram:

- Productos y cantidades.
- Nombre del cliente.
- Dirección o referencia.
- Teléfono de contacto para llamadas.

Implementación:
static/js/mejoras.js

No eliminar estos campos al modificar el carrito.

---

## Selector internacional de mapas

Implementado en static/js/mejoras.js.
Estilos en static/css/styles.css.
Carga desde templates/index.html.

Incluye directorios de América, Rusia, China, Europa,
Internacionales, Código abierto y Privacidad.

Aplicaciones: Google Maps, Apple Maps, Waze, Bing Maps,
Yandex Maps, 2GIS, Amap, Baidu Maps, HERE WeGo,
Mapy.com, OpenStreetMap, Organic Maps, OsmAnd y CoMaps.

Coordenadas BIOFARMA:
-13.50910395, -72.52759765.

Red Tor está temporalmente desactivado.
Versión de caché: mejoras.js?v=14.

No reemplazar mejoras.js completo: contiene también
animaciones y el sistema de pedidos.
