# Botica Lisuratas

Sitio web inicial para la tienda en línea de Botica Lisuratas, construido con Flask.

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

El catálogo está preparado para agregar productos y fotografías cuando estén
disponibles. No requiere base de datos en esta primera etapa.
