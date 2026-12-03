# Velora · web y campaña de Haizea

Web de marca de **Velora** (Velora Mobility, S.L.) y campaña de lanzamiento de **Haizea**, la e-bike urbana de Velora.

- **Web publicada:** https://ffraileand.github.io/velora-web/
- **Idiomas:** español (principal) e inglés.
- **Referencia de estructura y experiencia:** [Sol-y-Mar](https://github.com/Ffraileand/Sol-y-Mar), que no se ha modificado.

> **Proyecto académico.** Velora Mobility es una empresa ficticia y las cifras son supuestos del equipo. Las imágenes de producto son **renders conceptuales** (no fotografías) y se etiquetan como «Render conceptual». Los formularios son una **demo académica**: no envían ni guardan datos.

---

## Contenido

| Ruta | Página |
|---|---|
| `#es-inicio` · `#en-home` | Portada: Haizea como protagonista, promesas Velora+, formas de compra, campaña |
| `#es-e-bikes` · `#en-e-bikes` | E-bikes Velora: las cuatro e-bikes por familias (urbanas y plegables) |
| `#es-haizea`, `#es-bare`, `#es-tximista`, `#es-oinaztu` (igual en `#en-…`) | Una página por e-bike: precio, servicios Velora+, especificaciones, ventajas y gama completa |
| `#es-bicis` · `#en-bikes` | Catálogo de bicis sin motor (modelos conceptuales): Bidea (urbana), Egunero (uso diario), Errepide (carretera) y Mendi (montaña), con filtro por tipo |
| `#es-diseno-y-tecnologia` · `#en-design-and-technology` | Motor, batería, transmisión, luces y app, antirrobo, fabricación |
| `#es-velora-plus` · `#en-velora-plus` | Servicios Care, Team y Free, cómo funciona, empresas, preguntas frecuentes |
| `#es-galeria` · `#en-gallery` | Galería con filtros y visor (bicicleta, detalles, campaña, marca) |
| `#es-marca` · `#en-brand` | Quiénes somos, propuesta de valor, valores y nombres |
| `#es-contacto` · `#en-contact` | Formularios: prueba, empresas e información (`?tipo=prueba|empresas|info`) |
| `#es-empresas` · `#en-business` | Empresas: comprobador Ley 9/2025 (orientativo), 4 pasos, simulador de coste Team / Team Total y «Solicita un diagnóstico» |
| `#es-estrategia` · `#en-strategy` | Estrategia de marketing (enlazada desde el pie): públicos, posicionamiento, arquitectura de marca, embudo, KPI y enlaces QR |
| `#es-privacidad` · `#en-privacy` | Política de privacidad (demo académica, sin almacenamiento de datos) |

Novedades: selector de camino bajo la portada («Voy a trabajar en bici» / «Soy una empresa», se recuerda durante la visita), calculadora del trayecto en la portada, test de 3 preguntas y lista de espera de Velora+ Free en Velora+, preguntas frecuentes agrupadas con datos estructurados `FAQPage`, prototipo conceptual de la app en Diseño y tecnología, y botón fijo «Pide tu prueba» en móvil.

### Enlaces QR de la marquesina (UTM)

- Bilbao: `https://ffraileand.github.io/velora-web/#es-inicio?utm_source=marquesina&utm_campaign=haizea_lanzamiento&utm_content=bilbao`
- Madrid: `…&utm_content=madrid` · Zaragoza: `…&utm_content=zaragoza`

La web guarda los parámetros `utm_*` durante la visita (sessionStorage) y preselecciona la ciudad en los formularios.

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
4. Al publicar cambios en CSS o JS, cambia la versión `?v=…` en `index.html` y en los `import` de `assets/js` (búsqueda y reemplazo), para que los navegadores no mezclen archivos nuevos con otros guardados en caché.

También funciona en Netlify, Vercel o cualquier hosting estático: sube la carpeta tal cual.

## Editar

- **Textos:** `assets/js/content/es.js` y `en.js`. Cada página tiene su bloque (`home`, `haizea`, `tech`, `plus`…).
- **Colores y tipografía:** `assets/css/tokens.css`. Forest `#123D32`, Ivory `#F5F3EB` y Lime `#C7F36B` son los colores oficiales del *Brand Identity*.
- **Menú y rutas:** `assets/js/config.js`. Una entrada en forma de lista es un desplegable (`['ebikes', 'haizea', …]`).
- **Nombre:** la marca es **Velora** (bicis y e-bikes); **Velora+** nombra solo los servicios (Care, Team y Free). El logotipo de la cabecera y el pie es `velora-name.svg` / `velora-name-tagline.svg`: el logotipo oficial sin el «+».
- **Modelos:** textos en el bloque `models` de `content/es.js` y `en.js`. Haizea usa un render; Bare, Tximista, Oinaztu y las bicis sin motor usan ilustraciones de estudio dibujadas para el proyecto (etiqueta «Ilustración conceptual»). Para cambiar una imagen, sustituye el archivo en `assets/img/product/` manteniendo el nombre (mapa en `components/media.js`).
- **Direcciones:** cualquier dirección desconocida o antigua abre la página correspondiente o la portada; la web no muestra páginas de error.
- **Formularios:** por defecto funcionan en **modo demostración**: validan los campos, pero no envían nada y lo indican al usuario. Para recibir los mensajes, crea un formulario en un servicio como [Formspree](https://formspree.io) y pega su URL en `formEndpoint` dentro de `config.js`.

### Imágenes de producto

Los renders conceptuales están en `assets/img/product/` (WebP, carga diferida). El mapa de archivos y el pie «Render conceptual» están en `assets/js/components/media.js`; los textos alternativos ES/EN, en el bloque `media` de `content/es.js` y `en.js`. Para pasar a fotografía real, sustituye los archivos manteniendo los nombres y cambia `media.caption`.

## Marquesina

En `campaign/`:

| Archivo | Uso |
|---|---|
| `velora-haizea-marquesina-es.pdf` / `-en.pdf` | Para imprenta (formato mupi 120 × 176 cm, proporción 1185 × 1750 mm) |
| `velora-haizea-marquesina-es.jpg` / `-en.jpg` | 2400 px, para presentaciones |
| `velora-haizea-marquesina-es.svg` / `-en.svg` | Fuente editable |
| `velora-marquesina-instalada-es.png` / `-en.png` | Montaje fotográfico: la marquesina instalada en una parada real |
| `velora-qr-web.pdf` | Hoja A4 con el código QR a la web |

La marquesina lleva un código QR (abajo a la derecha) en lugar de la dirección: abre la portada con `utm_source=marquesina&utm_campaign=haizea_lanzamiento`.
| `brand/` | Logotipos vectoriales extraídos del *Brand Identity* (sin modificar) |

El diseño combina las referencias de campaña aportadas: el escenario oscuro con foco de luz y reflejo en el suelo de los banners de producto, el marco, la cinta y los medallones de los carteles clásicos de bicicletas, el bloque de precio y la descripción de los folletos de oferta, y algún trazo a mano. Todo va en los colores y la tipografía de Velora+. Antes de imprimir, la imprenta debe confirmar las sangrías y el formato exacto del soporte.

## Accesibilidad, rendimiento y SEO

- Enlace para saltar al contenido, foco visible, navegación por teclado en el menú, las pestañas y la galería (flechas y Escape), y `aria-current` en el menú.
- Contraste de texto según WCAG AA en las combinaciones de la marca. El texto Lime solo se usa sobre Forest.
- Respeta `prefers-reduced-motion`: sin animaciones de entrada ni de rueda.
- Imágenes con `loading="lazy"` y dimensiones fijadas, fuentes precargadas, sin librerías externas.
- Título y descripción por página e idioma, Open Graph y datos estructurados (Organization y Product).

## Pendiente

- Fotografía de producto de Haizea (y del resto de la gama). El render actual muestra un cambio de varias coronas con desviador y una carcasa en la zona del pedalier; conviene un render que refleje el motor en el buje trasero de 250 W y la transmisión de 7 velocidades.
- La marquesina usa el render a 988 px de ancho: suficiente para pantalla y presentaciones, no para imprenta a 120 × 176 cm. Hace falta un render en alta resolución antes de imprimir.
- Datos de contacto, dominio y direcciones de los talleres Velora.
- Conectar los formularios a un buzón (`formEndpoint`).
- Revisión legal de la política de privacidad.
- Validación en pruebas de las especificaciones (autonomía, peso, etc.).

## Licencias

- Código: © Velora Mobility, S.L. Todos los derechos reservados.
- Fuentes: Poppins e Inter, SIL Open Font License 1.1 (ver `assets/fonts/FONTS.md`).
- Logotipos y marcas Velora y Velora+: propiedad de Velora Mobility, S.L.
