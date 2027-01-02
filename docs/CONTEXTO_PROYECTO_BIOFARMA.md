CONTEXTO GENERAL DEL PROYECTO BIOFARMA

1. Descripción del proyecto

BIOFARMA es una página web de una botica ubicada en Mollepata, provincia de Anta, departamento de Cusco, Perú.

La web permite presentar:

Productos farmacéuticos.

Categorías de productos.

Servicios de la botica.

Medios de pago.

Atención farmacéutica.

Delivery.

Ofertas.

Información del establecimiento.

Contacto mediante WhatsApp y Telegram.

El objetivo es mantener una web moderna, visualmente atractiva, rápida, adaptable a celulares y funcional.

2. Tecnologías utilizadas

Python 3.

Flask.

HTML5.

CSS3.

JavaScript.

Git y GitHub.

PythonAnywhere para alojamiento web.

Pillow para auditoría y procesamiento de imágenes.

3. Estructura del proyecto

BOTICA-LISURATAS/ │ ├── app.py ├── requirements.txt ├── Procfile ├── README.md ├── LICENSE │ ├── docs/ │ └── CONTEXTO_PROYECTO_BIOFARMA.md │ ├── scripts/ │ ├── README.md │ ├── verificar_imagenes.py │ └── reportes/ │ ├── static/ │ ├── css/ │ │ ├── styles.css │ │ └── lightbox.css │ │ │ ├── js/ │ │ ├── main.js │ │ └── lightbox.js │ │ │ ├── images/ │ │ ├── medios_pago/ │ │ └── products/ │ │ │ └── videos/ │ └── templates/ └── index.html 

4. Archivos principales

app.py

Aplicación principal Flask. Gestiona las rutas, los datos y la presentación de la página.

templates/index.html

Plantilla HTML principal. Contiene las secciones de la página, tarjetas, productos, servicios y enlaces de contacto.

static/css/styles.css

Hoja de estilos principal.

IMPORTANTE: Contiene diseños, animaciones, efectos visuales, tarjetas, estilos adaptables y configuraciones particulares.

No reemplazar todo el archivo para realizar modificaciones pequeñas.

static/js/main.js

JavaScript principal.

Gestiona:

Menú móvil.

Búsqueda de productos.

Filtros por categorías.

Notificaciones.

Animación vinculada al desplazamiento.

Interacciones de la página.

static/css/lightbox.css

Estilos del ampliador de imágenes.

static/js/lightbox.js

Sistema de ampliación de imágenes.

Objetivo:

Abrir fotografías al hacer clic.

Mostrar imágenes en mayor tamaño.

Permitir pantalla completa.

Cerrar la visualización.

Mantener compatibilidad con móviles.

static/images/

Contiene las fotografías utilizadas en la página.

No eliminar fotografías sin comprobar primero sus referencias.

5. Características visuales importantes

La web tiene una identidad visual propia.

Se debe conservar:

Diseño oscuro.

Colores institucionales.

Animaciones.

Efectos de movimiento.

Tarjetas de servicios.

Diseño adaptable.

Efectos hover.

Presentación de productos.

Animaciones de desplazamiento.

No simplificar ni reemplazar los estilos existentes sin autorización.

6. Servicios y fotografías

La sección de servicios contiene fotografías relacionadas con:

Agente BCP.

Yape y Plin.

Pagos de luz.

Recargas telefónicas.

Entel.

Movistar.

Claro.

Bitel.

Delivery.

Atención farmacéutica.

Emergencias.

Ofertas.

Las imágenes se encuentran principalmente en:

static/images/medios_pago/

Problema visual que se está trabajando:

Algunas fotografías se muestran recortadas, especialmente las imágenes de pagos de luz y operadores telefónicos.

Se busca que el visitante pueda hacer clic en las fotografías y ampliarlas para verlas completas.

7. Contacto y pedidos

La web utiliza enlaces de WhatsApp y Telegram.

Estos enlaces ya funcionan y permiten dirigir al visitante a los canales de contacto.

IMPORTANTE:

No modificar los enlaces de WhatsApp y Telegram ni sus funciones al implementar mejoras visuales.

8. Scripts de mantenimiento

La carpeta scripts/ está destinada a herramientas auxiliares.

Actualmente:

verificar_imagenes.py

Este script:

Revisa las imágenes del proyecto.

Comprueba sus dimensiones.

Calcula el peso de cada archivo.

Detecta imágenes dañadas.

Busca referencias a imágenes inexistentes.

Genera informes en scripts/reportes/.

Las operaciones destructivas deben requerir confirmación.

9. Entorno de desarrollo

Proyecto local:

~/github/BOTICA-LISURATAS

Entorno virtual:

.venv

Activación:

source .venv/bin/activate 

Instalación de dependencias:

python -m pip install -r requirements.txt 

Comprobación de Python:

python -m py_compile app.py 

Comprobación de JavaScript, si Node.js está instalado:

node --check static/js/main.js node --check static/js/lightbox.js 

10. Git y publicación

El proyecto utiliza GitHub como repositorio principal.

Flujo recomendado:

git status git diff --check git add -A git commit -m "Descripción de los cambios" git push origin main 

Después de publicar, actualizar la aplicación alojada en PythonAnywhere.

No realizar commits ni push sin comprobar primero los cambios.

11. Historial reciente

Se realizaron estas mejoras:

Rediseño visual de tarjetas de servicios.

Incorporación de fotografías para medios de pago y servicios.

Limpieza de archivos de respaldo.

Eliminación de archivos auxiliares antiguos.

Organización de la carpeta scripts.

Creación del auditor de imágenes.

Corrección del reconocimiento de referencias a imágenes en JavaScript.

Creación inicial del sistema Lightbox para ampliar fotografías.

Commits conocidos:

9245952 Mejora visual de tarjetas de servicios con fotografías.

570ba2d Limpieza y organización de estructura del proyecto.

73a63b7 Mejora auditoría y validación de imágenes.

12. Lightbox: ampliación de fotografías

ESTADO: IMPLEMENTADO EN EL CÓDIGO.

El proyecto dispone de un sistema Lightbox para ampliar
fotografías desde la página web.

Archivos responsables:

- static/js/lightbox.js
- static/css/lightbox.css
- templates/index.html

Integración comprobada en la plantilla:

- Carga de lightbox.css.
- Carga de lightbox.js.
- Existencia del componente bf-lightbox.
- Integración con los botones product-consult.
- Coordinación con el sistema de pedidos de mejoras.js.

Funciones contempladas en la implementación:

- Ampliación de fotografías.
- Visualización en mayor tamaño.
- Cierre del visor.
- Pantalla completa.
- Adaptación a dispositivos móviles.
- Integración con productos y consultas.

IMPORTANTE:
La existencia e integración de los archivos fue comprobada
en el repositorio local. Antes de modificar el visor,
revisar su implementación y la guía técnica detallada.

No presentar esta funcionalidad como pendiente de creación.
Las pruebas de regresión deben realizarse cuando se modifique
el visor o alguna de sus dependencias.

13. Reglas obligatorias para futuras IA

Antes de modificar cualquier archivo:

Revisar su contenido actual.

Identificar las funciones existentes.

Comprobar las referencias entre HTML, CSS y JavaScript.

Evitar sobrescribir archivos completos innecesariamente.

Crear cambios pequeños y controlados.

Mantener las animaciones existentes.

No eliminar fotografías sin comprobar sus referencias.

No modificar enlaces funcionales de contacto.

Ejecutar verificaciones después de cada modificación.

No publicar cambios sin autorización.

Si se propone eliminar un archivo, comprobar primero que no se utiliza.

Si una mejora visual requiere cambiar CSS, utilizar reglas específicas antes que reemplazar estilos generales.

14. Objetivo a largo plazo

Convertir BIOFARMA en una web profesional para una botica, con:

Excelente presentación visual.

Catálogo organizado.

Fotografías ampliables.

Navegación sencilla.

Contacto directo.

Buena experiencia móvil.

Rendimiento optimizado.

Código organizado y mantenible.

Toda futura modificación debe respetar la identidad visual y las funcionalidades que ya existen.

Instrucción para cualquier IA que trabaje en este proyecto:

Lee este documento y revisa el código real antes de proponer modificaciones. Este documento es una guía de contexto, no sustituye la inspección del repositorio actual. Conserva las funcionalidades existentes y evita cambios destructivos.


15. ESTADO ACTUAL DEL PROYECTO - 31/12/2026

15.1. Identificación y publicación

Proyecto: BIOFARMA - BOTICA LISURATAS.

Repositorio oficial:
https://github.com/qurum/BOTICA-LISURATAS

Rama principal: main.

Página web publicada:
https://biofarma.pythonanywhere.com/#catalogo

Alojamiento: PythonAnywhere.

Tecnologías principales:
Python, Flask, HTML5, CSS3 y JavaScript.
Gunicorn se utiliza como servidor de aplicación.

15.2. Funcionalidades implementadas

- Página principal y catálogo de productos.
- Categorías y filtros.
- Servicios de la botica.
- Sistema de pedidos.
- Contacto mediante WhatsApp.
- Contacto mediante Telegram.
- Visor de fotografías Lightbox.
- Botones flotantes de contacto.
- Diseño adaptable a dispositivos móviles.
- Efectos visuales y animaciones propias.

Para conocer los detalles de cada funcionalidad,
consultar docs/GUIA_TECNICA_BIOFARMA.md.

15.3. Ubicación oficial de Biofarma

Dirección:
Frente a la Plaza de Armas de Mollepata.
Calle Ayacucho, Mollepata, Anta, Cusco, Perú.

Coordenadas oficiales:
Latitud: -13.50910395
Longitud: -72.52759765

Enlace directo:
https://www.google.com/maps?q=-13.50910395,-72.52759765

El botón flotante location-float abre esta ubicación
directamente en Google Maps.

El botón forma parte del grupo de contacto flotante,
manteniendo el siguiente orden:

1. Ubicación.
2. Telegram.
3. WhatsApp.

El bloque HTML de dirección duplicada del pie de página
fue eliminado.

Los enlaces de Telegram y WhatsApp se conservaron.

El diseño visual Neón Oceánico y sus animaciones
de punto, cruz y corazón deben mantenerse.

15.4. Historial reciente de ubicación

Commits publicados en la rama main:

7348b06 - Actualizar botón de ubicación a Google Maps
y eliminar dirección duplicada.

ab7aed1 - Documentar actualización del botón de ubicación
Google Maps.

También forman parte del historial anterior:

75d8d86 - Documentar y limpiar botón flotante de ubicación.
e35d36f - Mejorar botón flotante de ubicación con diseño neón.
726ad14 - Agregar botón flotante de ubicación.

El commit ab7aed1 es el último commit registrado
en el estado local y remoto comprobado el 31/12/2026.

15.5. Documentación oficial

Los documentos principales del proyecto son:

- AGENTS.md:
  Reglas obligatorias para trabajar en el repositorio.

- docs/CONTEXTO_PROYECTO_BIOFARMA.md:
  Contexto general, funcionalidades e historial.

- docs/GUIA_TECNICA_BIOFARMA.md:
  Arquitectura, implementación y mantenimiento técnico.

- GUIA_TECNICA.md:
  Guía técnica complementaria.

- README.md:
  Información inicial y ejecución del proyecto.

Antes de realizar modificaciones importantes,
consultar estos documentos y comprobar el código real.

15.6. Recursos locales protegidos

En el estado local comprobado existen recursos sin seguimiento
por Git:

- static/images/gif images/
- static/images/imagenes_ubicacion/
- templates/index.html.bak.20270101_104002

No eliminarlos ni incorporarlos automáticamente a commits.
Primero identificar su contenido y finalidad.

No eliminar fotografías originales ni recursos reservados
sin comprobar sus referencias y solicitar autorización.

15.7. Flujo obligatorio de mantenimiento

1. Leer AGENTS.md.
2. Leer el contexto general.
3. Consultar la guía técnica correspondiente.
4. Examinar el código actual.
5. Comprobar git status.
6. Realizar modificaciones pequeñas y controladas.
7. Ejecutar las comprobaciones correspondientes.
8. Revisar git diff y git diff --check.
9. Solicitar autorización antes de realizar commits y push.
10. Después de publicar en GitHub, actualizar PythonAnywhere
    cuando corresponda.

No afirmar que una prueba fue realizada si no se ejecutó.

15.8. Objetivo de continuidad

Mantener BIOFARMA como una plataforma web profesional,
estable, visualmente atractiva y adaptable a móviles.

Conservar las funcionalidades existentes y documentar
cada mejora importante.

El código real del repositorio siempre tiene prioridad
frente a información histórica que haya quedado desactualizada.


15.9. Botón Cómo llegar de emergencias

Fecha: 31/12/2026.

Se actualizó el botón 📍 Cómo llegar de la tarjeta
de Emergencias.

Archivo responsable:
- static/js/mejoras.js

Enlace anterior:
https://maps.app.goo.gl/9QXj4Y8rY7k9udqz9

Enlace nuevo:
https://www.google.com/maps?q=-13.50910395,-72.52759765

El botón utiliza las mismas coordenadas oficiales
que el botón flotante de ubicación.

Se conservaron:
- Botón WhatsApp.
- Botón Telegram.
- Diseño de los botones.
- Apertura del enlace en una pestaña nueva.

Se actualizó la versión de caché de mejoras.js
en templates/index.html a v=9.


15.10. Ubicación independiente de Google

Fecha: 31/12/2026.

Los dos botones de ubicación utilizan el esquema geográfico geo:
para permitir que el dispositivo abra una aplicación de mapas
compatible.

URI oficial:
geo:-13.50910395,-72.52759765

Archivos:
- templates/index.html
- static/js/mejoras.js

Se conserva la misma ubicación en ambos botones.
Se actualiza la caché de mejoras.js a v=10.
WhatsApp, Telegram y el diseño visual permanecen intactos.


15.11. Selector universal de aplicaciones de mapas

Fecha: 31/12/2026.

Se implementó un panel de elección manual de aplicaciones
para encontrar la ubicación de BIOFARMA.

Los dos botones utilizan el mismo selector:
- location-float de templates/index.html.
- Cómo llegar de la tarjeta Emergencias de mejoras.js.

Archivos responsables:
- static/js/mejoras.js
- static/css/styles.css
- templates/index.html

Aplicaciones incluidas:
1. Apple Maps.
2. Google Maps.
3. Waze.
4. Amap (Gaode Maps).
5. Baidu Maps.
6. OpenStreetMap.
7. Mapas del dispositivo mediante geo:.

Coordenadas oficiales:
- Latitud: -13.50910395.
- Longitud: -72.52759765.

Amap utiliza la posición WGS84.
Baidu Maps utiliza búsqueda por dirección para evitar
interpretar incorrectamente coordenadas de otro sistema.

El panel permite elegir manualmente una aplicación.
La disponibilidad y apertura dependen del dispositivo,
del navegador y de las aplicaciones instaladas.

Se conserva:
- Diseño Neón Oceánico.
- WhatsApp y Telegram.
- Adaptación a dispositivos móviles.
- Cierre del panel.
- Preferencia de movimiento reducido.

Versión de caché:
- mejoras.js?v=12

Esta implementación sustituye como comportamiento vigente
a los antiguos enlaces directos de ubicación documentados
en las secciones 15.9 y 15.10.

12. SELECTOR INTERNACIONAL DE MAPAS

Nuevo selector cartográfico implementado en mejoras.js,
con estilos en styles.css y activación desde index.html.

Directorios: América, Rusia, China, Europa, Internacionales,
Código abierto y Privacidad.

Aplicaciones: Google Maps, Apple Maps, Waze, Bing Maps,
Yandex Maps, 2GIS, Amap, Baidu Maps, HERE WeGo,
Mapy.com, OpenStreetMap, Organic Maps, OsmAnd y CoMaps.

Coordenadas:
Latitud: -13.50910395
Longitud: -72.52759765

Red Tor permanece temporalmente desactivado.

Versión de caché: mejoras.js?v=14.

13. MANTENIMIENTO

Conservar los directorios, coordenadas y enlaces.
Comprobar los enlaces antes de modificarlos.
No reemplazar mejoras.js completo porque también gestiona
las animaciones y el sistema de pedidos.

## ACTUALIZACIÓN 01/01/2027: BOTÓN DE UBICACIÓN

El botón flotante ahora dice "Encuéntranos frente a la Municipalidad de Mollepata", con nuevo diseño y "CLIC AQUÍ". Reemplaza la referencia del botón a la Plaza de Armas y Calle Ayacucho. Las coordenadas no cambiaron. Detalle en docs/GUIA_TECNICA_BIOFARMA.md.

## ESTADO VIGENTE 2027
Diseño colorido, botón de ubicación nuevo, títulos animados y textos sobrantes retirados. Las reglas están en AGENTS.md y prevalecen sobre el historial anterior. Apertura de apps de WhatsApp y Telegram en celular: pendiente de confirmar.
