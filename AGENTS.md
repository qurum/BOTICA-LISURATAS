# AGENTS.md - Reglas para trabajar en BIOFARMA

## 1. Antes de modificar
- Leer README.md.
- Leer docs/CONTEXTO_PROYECTO_BIOFARMA.md.
- Revisar el código actual antes de proponer cambios.
- Comprobar git status antes de trabajar.

## 2. Proteger el proyecto
- No eliminar funcionalidades existentes.
- No sobrescribir archivos completos sin necesidad.
- No eliminar imágenes sin comprobar sus referencias.
- No eliminar scripts útiles.
- No modificar enlaces funcionales de WhatsApp y Telegram.
- No reemplazar las animaciones existentes.
- No alterar innecesariamente los estilos CSS.

## 3. Diseño y apariencia
- Mantener la identidad visual de BIOFARMA.
- Conservar colores, animaciones y efectos.
- Mantener compatibilidad con móviles.
- Evitar imágenes recortadas cuando deban visualizarse completas.
- Las mejoras deben integrarse con el diseño existente.

## 4. HTML, CSS y JavaScript
- Revisar las dependencias entre archivos.
- Utilizar modificaciones específicas.
- Evitar duplicar funciones y estilos.
- Mantener compatibilidad con los navegadores modernos.
- Comprobar errores después de cada modificación.

## 5. Python y Flask
- Mantener las rutas existentes.
- No cambiar configuraciones de producción sin autorización.
- Comprobar sintaxis con py_compile.
- No introducir dependencias innecesarias.

## 6. Imágenes
- Mantener las imágenes organizadas en static/images.
- Verificar referencias antes de mover archivos.
- Utilizar scripts de auditoría cuando corresponda.
- No eliminar imágenes originales sin autorización.

## 7. Scripts
- Guardar herramientas auxiliares en scripts/.
- Documentar su funcionamiento.
- Las operaciones destructivas deben solicitar confirmación.
- Guardar informes en scripts/reportes/.

## 8. Git y publicación
- Revisar git diff antes de confirmar cambios.
- Ejecutar git diff --check.
- No hacer push sin autorización.
- No publicar cambios incompletos.
- No modificar el historial de Git sin autorización.

## 9. Forma de trabajar
- Realizar cambios pequeños y controlados.
- Explicar qué archivos se modificarán.
- Indicar los comandos de prueba.
- Informar de cualquier problema encontrado.
- No afirmar que algo funciona sin comprobarlo.

## 10. Prioridad absoluta

Conservar todo lo que ya funciona en BIOFARMA.

Mejorar sin destruir.
Optimizar sin perder funcionalidades.
Mantener el diseño, las animaciones y la experiencia del usuario.

---

## DOCUMENTACIÓN TÉCNICA OBLIGATORIA

Antes de realizar cualquier modificación, leer:

docs/GUIA_TECNICA_BIOFARMA.md

Esta guía explica la arquitectura, los archivos principales,
el catálogo, las animaciones, el visor de imágenes y el sistema
de pedidos.

No trabajar únicamente basándose en el nombre de los archivos.

Examinar el código real y sus dependencias antes de modificarlo.

Si se incorpora una funcionalidad nueva o se cambia una existente,
actualizar la documentación técnica y su historial de mejoras.

Si la documentación no coincide con el código actual,
prevalece el código comprobado y se debe corregir la documentación.

No eliminar ni duplicar funcionalidades existentes.

## Actualización: carrito con corazones

El carrito incorpora los botones Quitar uno y Agregar uno.

- Agregar uno incrementa una unidad.
- Quitar uno disminuye una unidad.
- Los corazones rojos representan la cantidad actual.
- Los cambios deben conservarse en LocalStorage.
- El contador general del carrito debe mantenerse sincronizado.

La implementación está en static/js/mejoras.js.

No eliminar ni sustituir estas funciones al modificar
el panel de confirmación. Comprobar ambos botones y
la persistencia después de recargar la página.

## Datos obligatorios del pedido

El formulario de confirmación debe solicitar:

- Nombre completo.
- Dirección o referencia.
- Teléfono de contacto para llamadas.

El teléfono de llamadas es independiente del
número de WhatsApp del cliente.

Los tres datos deben incluirse en el mensaje
preparado para WhatsApp y Telegram.

Mantener las validaciones y no eliminar campos
al modificar el sistema de pedidos.


## ACTUALIZACION: FOTOGRAFIAS DE CATEGORIAS

La página utiliza ocho categorías dinámicas definidas en app.py.
Cada categoría tiene una propiedad image que referencia una fotografía
ubicada en static/images/imagen de categoria/.

La correspondencia completa de slugs y archivos está documentada en:
docs/GUIA_TECNICA_BIOFARMA.md

Antes de cambiar las tarjetas:
- Mantener el bucle Jinja2 existente.
- Mantener los enlaces y data-category.
- No duplicar el sistema de categorías.
- No mover ni renombrar fotografías sin actualizar referencias.
- Mantener compatibilidad móvil.
- No modificar Lightbox ni el sistema de pedidos para cambios visuales.

## ACTUALIZACIÓN: REVISIÓN DE CATEGORÍAS Y GIT

### Trabajo realizado y comprobado

- Se incorporaron fotografías a las ocho categorías.
- Las categorías se mantienen definidas en app.py.
- Se conserva el bucle dinámico Jinja2.
- Se mantienen los enlaces al catálogo y data-category.
- Se conserva el sistema de filtros existente.
- Las fotografías utilizan carga diferida.
- Se mantienen los estilos adaptables a móviles.
- Se conserva el efecto hover y las transiciones.
- No se modificó el sistema Lightbox ni el carrito.

### Fotografías comprobadas

Ubicación: static/images/imagen de categoria/

1. medicamentos.jpg
2. perfumeria.webp
3. cosmeticos.jpg
4. cuidado-personal.jpg
5. suplementos.jpg
6. accesorios.webp
7. bebidas-energizantes.jpg
8. cuidado-bucal.jpg

Los ocho archivos existen y coinciden con app.py.

### Comprobaciones ejecutadas

- python3 -m py_compile app.py: correcto.
- git diff --check: correcto.
- Referencias HTML y CSS comprobadas.
- Tamaños y archivos de imágenes revisados.
- Estado de Git revisado.

### Recursos reservados

static/images/imagenes_ubicacion/ contiene cinco archivos
reservados para futuras funcionalidades.

No incorporarlos al sitio ni eliminarlos sin autorización.

### Reglas de trabajo

- No crear copias de seguridad innecesarias.
- No eliminar imágenes originales.
- No ejecutar Flask local: las pruebas visuales se realizan
  directamente en la web de PythonAnywhere.
- Primero terminar y revisar los cambios locales.
- Después subir los cambios autorizados a GitHub.
- Finalmente actualizar PythonAnywhere.
- No realizar push sin autorización.

## REGLAS DE MANTENIMIENTO: BOTÓN FLOTANTE DE UBICACIÓN

- La ubicación flotante está implementada en templates/index.html.
- Sus estilos están en static/css/styles.css.
- Mantener una sola implementación del diseño oceánico neón.
- No recuperar ni duplicar el CSS antiguo.
- Mantener el orden: ubicación, Telegram y WhatsApp.
- Conservar las animaciones de punto, cruz y corazón.
- Mantener adaptación móvil y prefers-reduced-motion.
- Consultar docs/GUIA_TECNICA_BIOFARMA.md antes de modificarlo.
- No alterar los enlaces de contacto al realizar cambios visuales.

- El botón location-float debe ser un enlace HTML <a> a Google Maps.
- Coordenadas oficiales: -13.50910395,-72.52759765.
- URL oficial: https://www.google.com/maps?q=-13.50910395,-72.52759765.
- No recuperar el bloque HTML duplicado .biofarma-direccion del footer.
- No modificar WhatsApp ni Telegram al mantener la ubicación.
- Mantener el orden: ubicación, Telegram y WhatsApp.
- Consultar la última actualización de docs/GUIA_TECNICA_BIOFARMA.md.

- El botón 📍 Cómo llegar de Emergencias se genera en static/js/mejoras.js.
- Debe utilizar las coordenadas oficiales -13.50910395,-72.52759765.
- Su enlace debe coincidir con el botón flotante de ubicación.
- No modificar WhatsApp, Telegram ni los estilos al cambiar el destino.
- La plantilla debe mantener actualizada la versión de caché de mejoras.js.

- Los dos botones de ubicación deben utilizar geo:-13.50910395,-72.52759765.
- Mantener idénticas las coordenadas en HTML y JavaScript.
- No volver a introducir enlaces exclusivos de Google Maps sin autorización.
- Mantener WhatsApp, Telegram y el diseño Neón Oceánico.


## SELECTOR UNIVERSAL DE MAPAS BIOFARMA

- Ambos botones de ubicación deben abrir el mismo panel manual.
- Botones: location-float y Cómo llegar de Emergencias.
- El selector se implementa en static/js/mejoras.js.
- Los estilos están en static/css/styles.css.
- Las coordenadas oficiales son -13.50910395,-72.52759765.
- Aplicaciones: Apple Maps, Google Maps, Waze, Amap, Baidu Maps,
  OpenStreetMap y Mapas del dispositivo.
- Mantener compatibilidad con iOS y Android.
- Amap utiliza coordenadas WGS84.
- Baidu utiliza búsqueda por dirección; no pasarle directamente
  coordenadas WGS84 como si fueran coordenadas BD-09.
- Mantener el diseño Neón Oceánico.
- No modificar WhatsApp ni Telegram.
- Actualizar la versión de caché de mejoras.js cuando cambie.
- No publicar sin autorización expresa.
- Después de publicar en GitHub, desplegar en PythonAnywhere
  cuando corresponda.

## REGLAS VIGENTES 2027 (prevalecen sobre cualquier documento o sección anterior)

- No restaurar textos retirados: "por confirmar", "consulta disponibilidad" en productos, descripciones de tarjetas, aviso de catálogo, contador de resultados, mensaje de categoría vacía, "También encuentras" ni los párrafos de categorías y galería.
- Conservar "Requiere receta médica" donde corresponda.
- Conservar el diseño actual: botón de ubicación, bloques DISENO COLORIDO 2027 y LETRAS BANDERA. No quitar ni simplificar estilos o animaciones sin autorización del propietario.
- No volver a versiones anteriores ni crear archivos .bak.
- WhatsApp y Telegram deben abrir la app (código al final de main.js). Funcionamiento en celular: pendiente de confirmar.
- El código actual tiene prioridad sobre el historial.
