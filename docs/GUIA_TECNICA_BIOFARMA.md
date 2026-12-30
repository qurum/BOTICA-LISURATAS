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
