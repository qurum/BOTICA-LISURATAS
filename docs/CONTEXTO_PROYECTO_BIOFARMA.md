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

12. Trabajo actualmente en desarrollo

Ampliación de imágenes (Lightbox)

Objetivo principal:

Permitir que las imágenes de la web se puedan ampliar al hacer clic.

Requisitos:

Ampliar imágenes de servicios.

Ampliar imágenes de productos.

Ampliar fotografías del establecimiento.

Mostrar fotografías completas sin recortes innecesarios.

Permitir pantalla completa.

Permitir cerrar mediante Escape.

Adaptarse a celulares.

No alterar animaciones originales.

No modificar enlaces de WhatsApp y Telegram.

Mantener intactos los filtros y la búsqueda de productos.

Archivos implicados:

static/js/lightbox.js

static/css/lightbox.css

templates/index.html

Pendiente: realizar pruebas visuales completas antes de publicar.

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

