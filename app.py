from urllib.parse import quote

from flask import Flask, render_template

app = Flask(__name__)

WHATSAPP_NUMBER = "51979048251"
WHATSAPP_MESSAGE = "Hola, Biofarma. Quisiera consultar sobre sus productos y disponibilidad."

CATEGORIES = [
    {"slug": "medicamentos", "name": "Medicamentos", "symbol": "✚", "style": "green"},
    {"slug": "perfumeria", "name": "Perfumería", "symbol": "✺", "style": "peach"},
    {"slug": "cosmeticos", "name": "Cosméticos", "symbol": "◉", "style": "yellow"},
    {"slug": "cuidado-personal", "name": "Cuidado personal", "symbol": "♡", "style": "blue"},
    {"slug": "suplementos", "name": "Suplementos", "symbol": "✳", "style": "green"},
    {"slug": "accesorios", "name": "Accesorios", "symbol": "✦", "style": "peach"},
    {"slug": "bebidas-energizantes", "name": "Bebidas energizantes", "symbol": "⚡", "style": "yellow"},
]

PRODUCTS = [
    {
        "slug": "paracetamol",
        "name": "Paracetamol 500 mg",
        "brand": "Genérico",
        "category": "medicamentos",
        "category_label": "Medicamentos",
        "description": "Medicamento de uso común en Perú. Marca, presentación y disponibilidad por confirmar.",
        "search_terms": "paracetamol analgesico generico",
    },
    {
        "slug": "ibuprofeno",
        "name": "Ibuprofeno 400 mg",
        "brand": "Genérico",
        "category": "medicamentos",
        "category_label": "Medicamentos",
        "description": "Medicamento de uso común en Perú. Consulta la presentación y si requiere receta.",
        "search_terms": "ibuprofeno generico",
    },
    {
        "slug": "loratadina",
        "name": "Loratadina 10 mg",
        "brand": "Genérico",
        "category": "medicamentos",
        "category_label": "Medicamentos",
        "description": "Medicamento de uso común en Perú. Marca, presentación y disponibilidad por confirmar.",
        "search_terms": "loratadina generico",
    },
    {
        "slug": "omeprazol",
        "name": "Omeprazol 20 mg",
        "brand": "Genérico",
        "category": "medicamentos",
        "category_label": "Medicamentos",
        "description": "Medicamento de uso común en Perú. Consulta la presentación y si requiere receta.",
        "search_terms": "omeprazol generico",
    },
    {
        "slug": "sales-rehidratacion",
        "name": "Sales de rehidratación oral",
        "brand": "Genérico",
        "category": "medicamentos",
        "category_label": "Medicamentos",
        "description": "Producto de farmacia. Presentación y disponibilidad por confirmar.",
        "search_terms": "sales rehidratacion oral suero",
    },
    {
        "slug": "colgate",
        "name": "Pasta dental Colgate",
        "brand": "Colgate",
        "category": "cuidado-personal",
        "category_label": "Cuidado personal",
        "description": "Producto visible en las fotos de la botica. Variedades y tamaños por confirmar.",
        "search_terms": "pasta dental crema dientes higiene bucal colgate",
    },
    {
        "slug": "vitis",
        "name": "Cuidado bucal VITIS",
        "brand": "VITIS",
        "category": "cuidado-personal",
        "category_label": "Cuidado personal",
        "description": "Producto visible en las fotos de la botica. Artículos y presentaciones por confirmar.",
        "search_terms": "vitis higiene bucal dental cuidado personal",
    },
]


@app.get("/")
def home():
    return render_template(
        "index.html",
        categories=CATEGORIES,
        products=PRODUCTS,
        phone_display="979 048 251",
        phone_href="+51979048251",
        whatsapp_href=f"https://wa.me/{WHATSAPP_NUMBER}?text={quote(WHATSAPP_MESSAGE)}",
        telegram_href=f"https://t.me/+{WHATSAPP_NUMBER}?text={quote(WHATSAPP_MESSAGE)}",
    )
