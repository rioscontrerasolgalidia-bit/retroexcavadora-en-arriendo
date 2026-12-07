# Arriendo de retroexcavadora con operador — sitio web

Sitio de una sola página (HTML, CSS y JavaScript, sin dependencias ni compilación).
Arriendo de retroexcavadora con operador incluido en la Región de Valparaíso.

## Estructura

```
index.html              Página completa (secciones, SEO, datos estructurados)
assets/css/styles.css   Estilos, animaciones y diseño adaptable
assets/js/config.js     DATOS EDITABLES (WhatsApp, nombre, correo)
assets/js/main.js       Menú, animaciones, enlaces a WhatsApp y formulario
assets/img/             Fotos propias recortadas + favicon
robots.txt, sitemap.xml SEO (reemplazar [TU-DOMINIO])
```

## Datos que debes completar

1. **`assets/js/config.js`**
   - `whatsapp`: número en formato internacional, solo dígitos (ej. de formato: `569XXXXXXXX`).
     Mientras no se configure, los botones abren WhatsApp para que el visitante elija el contacto.
   - `businessName`: nombre comercial (aparece en logo, pie de página y menú).
   - `email`: opcional.
2. **Dominio**: en `index.html` (etiqueta `canonical`), `robots.txt` y `sitemap.xml`.
3. **Fotos reales de trabajos**: en `index.html`, sección `#galeria`, reemplaza cada bloque
   `gallery__item--empty` por:
   ```html
   <figure class="gallery__item reveal">
     <img loading="lazy" src="assets/img/mi-foto.jpg" alt="Descripción de la foto" width="800" height="600">
     <figcaption>Excavaciones para piscinas</figcaption>
   </figure>
   ```
   Usa JPG de máximo ~1600 px de ancho y menos de 300 KB.
4. **Fotos de servicios**: las tarjetas 1 a 5 y la portada usan fotos referenciales de Unsplash.
   Cámbialas por fotos propias cuando las tengas (atributo `src` de cada `<img>`).

## Ver el sitio en tu computador

Abre `index.html` en el navegador, o levanta cualquier servidor estático en esta carpeta.
