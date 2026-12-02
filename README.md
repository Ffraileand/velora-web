# Velora+ · web y campaña de Haizea

Web de marca de **Velora+** (Velora Mobility, S.L.) y campaña de lanzamiento de **Haizea**, la e-bike urbana de Velora.

- **Web publicada:** https://ffraileand.github.io/velora-web/
- **Idiomas:** español (principal) e inglés.
- **Referencia de estructura y experiencia:** [Sol-y-Mar](https://github.com/Ffraileand/Sol-y-Mar), que no se ha modificado.

> **Imágenes provisionales.** Todavía no hay fotografía de producto de Haizea. Las imágenes de la bicicleta son una **ilustración genérica de e-bike urbana**, marcada como «Imagen provisional» en toda la web y en la marquesina. Hay que sustituirla por fotografía real antes de publicar la campaña (ver «Cambiar las imágenes»).

---

## Contenido

| Ruta | Página |
|---|---|
| `#es-inicio` · `#en-home` | Portada: Haizea como protagonista, promesas Velora+, formas de compra, campaña |
| `#es-haizea` · `#en-haizea` | Producto: precio, especificaciones, ventajas y gama completa |
| `#es-diseno-y-tecnologia` · `#en-design-and-technology` | Motor, batería, transmisión, luces y app, antirrobo, fabricación |
| `#es-velora-plus` · `#en-velora-plus` | Servicios Care, Team y Free, cómo funciona, empresas, preguntas frecuentes |
| `#es-galeria` · `#en-gallery` | Galería con filtros y visor (bicicleta, detalles, campaña, marca) |
| `#es-marca` · `#en-brand` | Quiénes somos, propuesta de valor, valores, nombres e identidad visual |
| `#es-contacto` · `#en-contact` | Formularios: prueba, empresas e información (`?tipo=prueba|empresas|info`) |
| `#es-privacidad` · `#en-privacy` | Política de privacidad (texto provisional) |

Todos los datos de producto, precios y servicios proceden del plan de marketing de Velora+ (Grupo F2). Las especificaciones de Haizea son **objetivos de diseño pendientes de validación**, y la web lo indica.

## Tecnología

El proyecto de referencia es un único `index.html` de 1,2 MB con todo el código, los textos y las imágenes incrustados. Aquí se mantiene lo que funciona de esa referencia (JavaScript sin dependencias, rutas con `#`, selector de idioma, formularios con validación) y se organiza el código en módulos:

- **HTML + CSS + JavaScript (módulos ES)**, sin frameworks ni paso de compilación. Se publica tal cual en GitHub Pages y se edita con cualquier editor.
- **Rutas con `#`** (`#es-haizea`): funcionan en GitHub Pages sin configuración de servidor.
- **Fuentes propias** (Poppins e Inter, licencia OFL), sin llamadas a Google Fonts: carga más rápida y sin terceros.
- **Sin cookies.** Solo se guarda en el navegador el idioma elegido.

```
velora-web/
├── index.html              # Estructura, SEO, Open Graph y datos estructurados
├── 404.html                # Redirige a la portada
├── favicon.svg · apple-touch-icon.png · site.webmanifest · robots.txt
├── assets/
│   ├── css/
│   │   ├── tokens.css      # Sistema de diseño: colores, tipografía, espacios
│   │   ├── base.css        # Reset, tipografía, utilidades y accesibilidad
│   │   └── components.css  # Cabecera, botones, hero, tarjetas, galería, formularios…
│   ├── js/
│   │   ├── main.js         # Arranque, render de páginas y metadatos
│   │   ├── config.js       # Idiomas, rutas, menú y destino de formularios
│   │   ├── router.js       # Rutas #<idioma>-<página>
│   │   ├── i18n.js         # Idioma por defecto y preferencia guardada
│   │   ├── content/es.js   # Todos los textos en español
│   │   ├── content/en.js   # Todos los textos en inglés
│   │   ├── components/     # header, footer, forms, ui, reveal
│   │   ├── views/          # Una vista por página
│   │   └── art/bike.js     # Ilustración provisional de la bici (SVG) y sus encuadres
│   ├── fonts/              # Poppins e Inter (WOFF, subconjunto latino)
│   └── img/                # Logotipos, campaña e imagen para redes
└── campaign/               # Marquesina (PNG, PDF y SVG editable), simulación y logotipos
```

## Ejecutar en local

Los módulos de JavaScript necesitan un servidor (no basta con abrir el archivo con doble clic).

```bash
git clone https://github.com/Ffraileand/velora-web.git
cd velora-web
python3 -m http.server 8080      # o: npx serve .
```

Abre http://localhost:8080.

## Publicar

La web se publica con **GitHub Pages** desde la rama `main` (carpeta raíz):

1. En GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch**.
2. Rama `main`, carpeta `/ (root)`. Guardar.
3. Cada `git push` a `main` actualiza la web en uno o dos minutos.

También funciona en Netlify, Vercel o cualquier hosting estático: sube la carpeta tal cual.

## Editar

- **Textos:** `assets/js/content/es.js` y `en.js`. Cada página tiene su bloque (`home`, `haizea`, `tech`, `plus`…).
- **Colores y tipografía:** `assets/css/tokens.css`. Forest `#123D32`, Ivory `#F5F3EB` y Lime `#C7F36B` son los colores oficiales del *Brand Identity*.
- **Menú y rutas:** `assets/js/config.js`.
- **Formularios:** por defecto funcionan en **modo demostración**: validan los campos, pero no envían nada y lo indican al usuario. Para recibir los mensajes, crea un formulario en un servicio como [Formspree](https://formspree.io) y pega su URL en `formEndpoint` dentro de `config.js`.

### Cambiar las imágenes provisionales

1. Añade las fotos de Haizea en `assets/img/product/` (recomendado: JPG/WebP de 1600 px de ancho).
2. En `assets/js/views/home.js`, `haizea.js`, `tech.js` y `gallery.js`, sustituye las llamadas a `bikeSVG(...)` por etiquetas `<img>` con texto alternativo.
3. Quita las etiquetas «Imagen provisional» (`provTag(...)`) y el aviso del pie (`footer.provNote`).
4. Repite la marquesina con la foto real: `campaign/velora-haizea-marquesina-es.svg` se puede abrir en Illustrator, Inkscape o Figma. Tienes que tener Poppins e Inter instaladas.

## Marquesina

En `campaign/`:

| Archivo | Uso |
|---|---|
| `velora-haizea-marquesina-es.pdf` / `-en.pdf` | Para imprenta (formato mupi 120 × 176 cm, proporción 1185 × 1750 mm) |
| `velora-haizea-marquesina-es.jpg` / `-en.jpg` | 2400 px, para presentaciones |
| `velora-haizea-marquesina-es.svg` / `-en.svg` | Fuente editable |
| `velora-marquesina-instalada-es.png` / `-en.png` | Montaje fotográfico: la marquesina instalada en una parada real |
| `brand/` | Logotipos vectoriales extraídos del *Brand Identity* (sin modificar) |

El diseño combina las referencias de campaña aportadas: el escenario oscuro con foco de luz y reflejo en el suelo de los banners de producto, el marco, la cinta y los medallones de los carteles clásicos de bicicletas, el bloque de precio y la descripción de los folletos de oferta, y algún trazo a mano. Todo va en los colores y la tipografía de Velora+. Antes de imprimir, la imprenta debe confirmar las sangrías y el formato exacto del soporte.

## Accesibilidad, rendimiento y SEO

- Enlace para saltar al contenido, foco visible, navegación por teclado en el menú, las pestañas y la galería (flechas y Escape), y `aria-current` en el menú.
- Contraste de texto según WCAG AA en las combinaciones de la marca. El texto Lime solo se usa sobre Forest.
- Respeta `prefers-reduced-motion`: sin animaciones de entrada ni de rueda.
- Imágenes con `loading="lazy"` y dimensiones fijadas, fuentes precargadas, sin librerías externas.
- Título y descripción por página e idioma, Open Graph y datos estructurados (Organization y Product).

## Pendiente

- Fotografía de producto de Haizea (y del resto de la gama).
- Datos de contacto, dominio y direcciones de los talleres Velora.
- Conectar los formularios a un buzón (`formEndpoint`).
- Revisión legal de la política de privacidad.
- Validación en pruebas de las especificaciones (autonomía, peso, etc.).

## Licencias

- Código: © Velora Mobility, S.L. Todos los derechos reservados.
- Fuentes: Poppins e Inter, SIL Open Font License 1.1 (ver `assets/fonts/FONTS.md`).
- Logotipo y marca Velora+: propiedad de Velora Mobility, S.L.
