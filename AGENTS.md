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
