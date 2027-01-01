# Biofarma

Sitio web de Biofarma, construido con Flask. Incluye categorías de farmacia,
productos de referencia y una galería de fotos de la botica. El catálogo no
confirma existencias: consulta disponibilidad y presentaciones antes de comprar.

## Ejecutar localmente

1. Crea y activa un entorno virtual de Python.
2. Instala las dependencias:

   ```bash
   pip install -r requirements.txt
   ```

3. Inicia la aplicación:

   ```bash
   flask --app app run --debug
   ```

Abre `http://127.0.0.1:5000` en tu navegador.

## Despliegue en Render

El repositorio incluye un `Procfile` para iniciar la aplicación con Gunicorn.
Configura el servicio web para instalar dependencias desde `requirements.txt` y
usa `gunicorn app:app` como comando de inicio.

El catálogo está preparado para completar productos, presentaciones, precios y
stock cuando se confirme el inventario. No requiere base de datos en esta primera etapa.

## Selector internacional de mapas

BIOFARMA incorpora un selector de aplicaciones cartográficas
desde los controles de ubicación.

Directorios:
- América.
- Rusia.
- China.
- Europa.
- Internacionales.
- Código abierto.
- Privacidad.

Aplicaciones:
Google Maps, Apple Maps, Waze, Bing Maps, Yandex Maps,
2GIS, Amap, Baidu Maps, HERE WeGo, Mapy.com,
OpenStreetMap, Organic Maps, OsmAnd y CoMaps.

Coordenadas:
- Latitud: -13.50910395
- Longitud: -72.52759765

Archivos relacionados:
- templates/index.html
- static/css/styles.css
- static/js/mejoras.js

Red Tor permanece temporalmente desactivado.
Versión de caché de mejoras.js: v=14.
