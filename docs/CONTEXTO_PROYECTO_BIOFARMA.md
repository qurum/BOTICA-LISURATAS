# BIOFARMA - Contexto del proyecto

Reglas de trabajo: AGENTS.md. Detalle técnico: docs/GUIA_TECNICA_BIOFARMA.md.

## 1. El negocio
BIOFARMA (Botica Lisuratas) es una botica en Mollepata, provincia de Anta, Cusco, Perú, frente a la Municipalidad de Mollepata.
Atención las 24 horas. Coordenadas: -13.50910395, -72.52759765.

## 2. La web
- Publicada en https://biofarma.pythonanywhere.com (PythonAnywhere).
- Repositorio: https://github.com/qurum/BOTICA-LISURATAS (rama main).
- Presenta productos y categorías, servicios (Agente BCP, Yape y Plin, pago de servicios, recargas, delivery, atención farmacéutica, emergencias y ofertas), fotos de la botica y contacto.
- Tiene pedidos por WhatsApp y Telegram, visor de fotos y selector de mapas.
- Se usa sobre todo desde el celular.

- Los botones "Agregar al pedido" tienen un carrito animado de 7 colores.

## 3. Objetivo
Una web de botica moderna, colorida, animada, rápida y fácil de usar, en tono positivo y sin frases de "por confirmar" o "falta actualizar".

## 4. Entorno
- Carpeta local: ~/github/BOTICA-LISURATAS
- Tecnologías: Python, Flask, HTML, CSS y JavaScript. Pillow se usa en la auditoría de imágenes.
- scripts/verificar_imagenes.py revisa dimensiones, peso, daños y referencias de imágenes, y deja informes en scripts/reportes/.

## 5. Pendientes
- Confirmar que WhatsApp y Telegram abren la app en el celular.
- Revisar si todavía se ven recortadas las fotos de pago de luz y de operadores telefónicos.

## 6. Ideas futuras (no implementadas)
Administración de productos, stock y precios, base de datos de pedidos, historial de clientes, panel administrativo, pagos en línea y estadísticas.

- La web se puede ver en 8 idiomas y su video de fondo muestra la fachada de la botica.
