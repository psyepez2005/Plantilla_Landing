# Contrato de configuración de la landing

Referencia para quien construya el backend y el SetPanel. El tipo TypeScript vive en
`src/app/core/models/landing-config.model.ts` (interfaz `LandingConfig`); este documento lo describe.

- **Origen actual:** `public/mock/landing-config.json` (servido como `mock/landing-config.json`).
- **Punto de carga:** `LandingConfigService` hace un `GET` a `environment.landingConfigUrl` y pasa la respuesta por
  `mapLandingConfig` (`landing-config.mapper.ts`).
- **Integrar el backend:** cambiar la URL en `src/environments/environment.ts`. Si el backend responde con otra forma,
  adaptar solo el mapper.

Convenciones:

- ✅ = obligatorio · ⬜ = opcional.
- Todas las imágenes e íconos son `ImageAsset`: `{ "url": string | null, "alt": string }`. Con `url: null` (o si la
  URL falla) se muestra un placeholder neutro. Para imágenes decorativas, `alt: ""`.
- Las URLs pueden ser absolutas (`https://…`) o relativas al sitio.
- Colores en cualquier formato CSS válido (`#c8202f`, `rgb(…)`).

## Raíz

| Campo | Tipo | | Descripción |
|---|---|---|---|
| `company` | `CompanyConfig` | ✅ | Datos de la empresa |
| `theme` | `ThemeConfig` | ✅ | Colores, fuentes y radios |
| `ui` | `UiLabels` | ✅ | Textos de interfaz (accesibilidad, estados) |
| `header` | `HeaderConfig` | ✅ | Ítems del navbar |
| `sections` | `SectionsConfig` | ✅ | Una entrada por sección |
| `footer` | `FooterConfig` | ✅ | Contenido del footer |

## `company`

| Campo | Tipo | | Descripción |
|---|---|---|---|
| `name` | string | ✅ | Nombre comercial. También es el título de la pestaña |
| `logo` | ImageAsset | ✅ | Logo horizontal para fondo claro (header) |
| `slogan` | string | ✅ | Eslogan o descriptor |

## `theme`

`ThemeService` publica cada valor como variable CSS (`--lp-color-*`, `--lp-font-*`, `--lp-radius-*`) y Tailwind los
consume como tokens (`bg-primary`, `font-label`, `rounded-lg`…).

`colors` (todos ✅): `primary`, `primaryDark`, `accent`, `ink`, `heading`, `body`, `muted`, `secondary`, `line`,
`surface`, `surfaceAlt`, `surfaceDark`, `onDark`, `overlayStart`, `overlayMiddle`, `overlayEnd`. El uso de cada uno
está en `docs/variantes.md`.

`fonts` (todos ✅): `body`, `heading`, `label`, `accent`. Cada uno es `{ "family": string, "url"?: string }`, donde
`family` es el valor de `font-family` y `url` (⬜) una hoja de estilos a cargar (p. ej. Google Fonts).

`radii` (todos ✅): `sm`, `md`, `lg`, `xl` como longitudes CSS (`"4px"`).

## `ui`

Todos ✅, de tipo string: `openMenu`, `closeMenu`, `mainNavigation`, `previous`, `next`, `goToSlide`, `carousel`,
`slide`, `zoomIn`, `zoomOut`, `mapLocations`. Se usan en `aria-label` y roles de los carruseles, del menú y del mapa.

Los mensajes de carga y error se muestran antes de tener la configuración, así que viven en `environment.bootMessages`.

## `header`

| Campo | Tipo | | Descripción |
|---|---|---|---|
| `navItems[]` | `{ label: string, target: string }` | ✅ | `target` es el `anchorId` de una sección (sin `#`) |

## `sections`

Cada sección tiene la misma envoltura:

| Campo | Tipo | | Descripción |
|---|---|---|---|
| `enabled` | boolean | ✅ | `false` oculta la sección |
| `layout` | `'v1' \| 'v2' \| …` | ✅ | Variante de diseño. Valores válidos por sección abajo |
| `anchorId` | string | ✅ | Id HTML de la sección (destino del navbar) |
| `data` | objeto | ✅ | Contenido propio de la sección (igual para todas sus variantes) |

Botones (`LinkButton`): `{ "label": string, "url": string, "style": "primary" | "secondary" }`. Cada variante decide
cómo pintar el estilo `secondary` (contorno claro sobre fondo oscuro, contorno oscuro sobre fondo claro).

### `hero` — layouts `v1`, `v2`

| Campo | Tipo | | Descripción |
|---|---|---|---|
| `slides[]` | `HeroSlide` | ✅ | Al menos uno. Con un solo slide no se muestran flechas |
| `slides[].background` | ImageAsset | ✅ | Foto de fondo |
| `slides[].title` | string | ✅ | |
| `slides[].subtitle` | string | ✅ | |
| `slides[].buttons[]` | LinkButton | ✅ | 0 a 2 botones |
| `autoplayMs` | number | ⬜ | Milisegundos entre slides. Sin valor o `0`: sin autoplay. Se desactiva con `prefers-reduced-motion` |

### `clients` — layout `v1`

| Campo | Tipo | | Descripción |
|---|---|---|---|
| `title` | string | ✅ | Título entre líneas |
| `companies[]` | `{ name: string, logo: ImageAsset }` | ✅ | Logos de la marquesina (se muestran en escala de grises) |

### `services` — layouts `v1`, `v2`, `v3`

| Campo | Tipo | | Descripción |
|---|---|---|---|
| `eyebrow` | string | ✅ | |
| `title` | string | ✅ | |
| `items[]` | `{ image: ImageAsset, title: string, description: string }` | ✅ | El diseño está pensado para 5 ítems (v1: 2 + 3; v2: bento de 5). Con otra cantidad la cuadrícula se reparte en filas |
| `seeAll` | `ServicesSeeAll` | ⬜ | Activa "Ver más" y la vista con todos los servicios. Con él, la v1 muestra 4 servicios y la tarjeta; la v2, 4 servicios y la tarjeta en el lugar del cuarto; la v3 agrega el enlace después de las pestañas |
| `seeAll.title` | string | ✅ | Título de la tarjeta y texto del enlace de la v3 ("Ver más") |
| `seeAll.description` | string | ✅ | Texto de la tarjeta ("Revisa todos nuestros servicios aquí.") |
| `seeAll.pageTitle` | string | ✅ | Título de la vista con todos los servicios |
| `seeAll.backLabel` | string | ✅ | Enlace para volver a la landing ("Volver al inicio") |

La tarjeta "Ver más" arma su mosaico con las fotos de los primeros 4 servicios. La vista con todos los servicios se abre
en `#/servicios` y lista todos los `items`.

### `successCases` — layouts `v1`, `v2`, `v3`

| Campo | Tipo | | Descripción |
|---|---|---|---|
| `eyebrow` | string | ✅ | |
| `title` | string | ✅ | |
| `cases[]` | `{ image: ImageAsset, title: string, description: string }` | ✅ | El número (01, 02…) se calcula por posición |

### `cta` — layouts `v1`, `v2`

| Campo | Tipo | | Descripción |
|---|---|---|---|
| `title` | string | ✅ | |
| `subtitle` | string | ✅ | |
| `buttons[]` | LinkButton | ✅ | Normalmente uno |
| `background` | ImageAsset | ⬜ | Imagen de fondo de la banda/tarjeta. Sin valor se usan los colores del tema |

### `about` — layouts `v1`, `v2`, `v3`, `v4`

| Campo | Tipo | | Descripción |
|---|---|---|---|
| `eyebrow` | string | ✅ | |
| `title` | string | ✅ | |
| `description` | string | ✅ | Párrafo de presentación |
| `descriptionLabel` | string | ✅ | Título de la tarjeta con la descripción en `v3` ("Quiénes somos") |
| `textBlocks[]` | `{ title: string, text: string }` | ✅ | Tarjetas (Misión, Visión…) |

### `stats` — layouts `v1`, `v2`, `v3`

Se muestra justo debajo de "Sobre nosotros".

| Campo | Tipo | | Descripción |
|---|---|---|---|
| `stats[]` | `{ value: string, label: string, icon: ImageAsset }` | ✅ | `value` es texto libre (`"10+"`) |

### `team` — layouts `v1`, `v2`, `v3`

| Campo | Tipo | | Descripción |
|---|---|---|---|
| `eyebrow` | string | ✅ | |
| `title` | string | ✅ | |
| `members[]` | `TeamMember` | ✅ | |
| `members[].photo` | ImageAsset | ✅ | Retrato. En `v2` y `v3` se recorta en círculo |
| `members[].name` | string | ✅ | |
| `members[].role` | string | ✅ | |
| `members[].socials[]` | `SocialLink` | ⬜ | Reservado. El diseño actual no las muestra |

### `testimonials` — layouts `v1`, `v2`

| Campo | Tipo | | Descripción |
|---|---|---|---|
| `title` | string | ✅ | Título entre líneas |
| `items[]` | `Testimonial` | ✅ | |
| `items[].quote` | string | ✅ | Cita (con comillas si se desean) |
| `items[].author` | string | ✅ | |
| `items[].role` | string | ✅ | Se muestra como `role - company` |
| `items[].company` | string | ✅ | |
| `items[].photo` | ImageAsset | ✅ | Avatar |
| `autoplayMs` | number | ⬜ | Igual que en el hero |

### `contact` — layout `v1`

| Campo | Tipo | | Descripción |
|---|---|---|---|
| `eyebrow` | string | ✅ | |
| `title` | string | ✅ | |
| `items[]` | `ContactItem` | ✅ | |
| `items[].icon` | ImageAsset | ✅ | Ícono de 24px |
| `items[].label` | string | ⬜ | Texto en negrita antes del valor |
| `items[].value` | string | ✅ | |
| `items[].url` | string | ⬜ | Convierte el valor en enlace (`tel:`, `mailto:`, `https://wa.me/…`) |
| `items[].locationId` | string | ⬜ | `id` de una sucursal de `map.locations`. El dato se vuelve un botón que la marca en el mapa |
| `map.zoom` | number | ✅ | Zoom de OpenStreetMap (1–19) |
| `map.locations[]` | `MapLocation` | ✅ | Sucursales. La primera se muestra al cargar. Con más de una aparecen los botones del mapa |
| `map.locations[].id` | string | ✅ | Identificador único, el que usa `items[].locationId` |
| `map.locations[].name` | string | ✅ | Texto del botón del mapa ("Matriz Loja") |
| `map.locations[].pinLabel` | string | ✅ | Etiqueta sobre el marcador ("PuntoPymes Matriz") |
| `map.locations[].lat` / `lng` | number | ✅ | Coordenadas del marcador |

## `footer`

| Campo | Tipo | | Descripción |
|---|---|---|---|
| `brand.logo` | ImageAsset | ✅ | Logo para fondo oscuro |
| `brand.name` | string | ✅ | |
| `brand.descriptor` | string | ✅ | |
| `description` | string | ✅ | |
| `contactLabel` | string | ✅ | Título de la columna de datos ("Contáctanos") |
| `socialsLabel` | string | ✅ | Título de la columna de redes ("Síguenos") |
| `socials[]` | `{ network: string, url: string, iconUrl: string, handle?: string }` | ✅ | Se muestra el ícono y al lado `handle`, el usuario de la cuenta (por ejemplo `@puntopymes`). Si no hay `handle`, se muestra `network`. `network` es el texto alternativo del ícono |
| `contactItems[]` | `ContactItem` | ✅ | Igual que en contacto (sin `label` en el diseño). Teléfono, horario y ubicaciones se listan en la columna del centro |
| `copyright` | string | ✅ | |
| `legalLinks[]` | `{ label: string, url: string }` | ✅ | |

## Ejemplo mínimo

El ejemplo completo con todos los datos del diseño es `public/mock/landing-config.json`. Forma resumida:

```json
{
  "company": {
    "name": "Punto Pymes",
    "logo": { "url": "https://cdn.ejemplo.com/logo.svg", "alt": "Punto Pymes" },
    "slogan": "Software development center"
  },
  "theme": {
    "colors": { "primary": "#c8202f", "primaryDark": "#a21726", "accent": "#d51f36", "ink": "#1a1a1c", "heading": "#0f172a", "body": "#2a2a2c", "muted": "#6e6e73", "secondary": "#808285", "line": "#e2e2e5", "surface": "#ffffff", "surfaceAlt": "#f4f4f5", "surfaceDark": "#2a2a2c", "onDark": "#ffffff", "overlayStart": "#0f172a", "overlayMiddle": "#18181b", "overlayEnd": "#991b1b" },
    "fonts": {
      "body": { "family": "'Montserrat', sans-serif", "url": "https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700&display=swap" },
      "heading": { "family": "'Montserrat', sans-serif" },
      "label": { "family": "'Inter', sans-serif", "url": "https://fonts.googleapis.com/css2?family=Inter:wght@600&display=swap" },
      "accent": { "family": "'Plus Jakarta Sans', sans-serif" }
    },
    "radii": { "sm": "4px", "md": "8px", "lg": "16px", "xl": "24px" }
  },
  "ui": { "openMenu": "Abrir menú", "closeMenu": "Cerrar menú", "mainNavigation": "Navegación principal", "previous": "Anterior", "next": "Siguiente", "goToSlide": "Ir al elemento", "carousel": "carrusel", "slide": "elemento", "zoomIn": "Acercar mapa", "zoomOut": "Alejar mapa", "mapLocations": "Sucursales en el mapa" },
  "header": { "navItems": [{ "label": "Inicio", "target": "inicio" }, { "label": "Contacto", "target": "contacto" }] },
  "sections": {
    "hero": {
      "enabled": true, "layout": "v1", "anchorId": "inicio",
      "data": {
        "autoplayMs": 7000,
        "slides": [{
          "background": { "url": "https://cdn.ejemplo.com/hero.jpg", "alt": "Equipo trabajando" },
          "title": "Soluciones tecnológicas para tu empresa",
          "subtitle": "Transformamos tu negocio con software a medida.",
          "buttons": [{ "label": "Contáctanos ahora", "url": "#contacto", "style": "primary" }]
        }]
      }
    },
    "contact": {
      "enabled": true, "layout": "v1", "anchorId": "contacto",
      "data": {
        "eyebrow": "Contacto", "title": "Conversemos sobre tu proyecto",
        "items": [{ "icon": { "url": "https://cdn.ejemplo.com/tel.svg", "alt": "" }, "label": "WhatsApp:", "value": "+593 96 746 0127", "url": "https://wa.me/593967460127" }],
        "map": {
          "zoom": 16,
          "locations": [{ "id": "loja", "name": "Matriz Loja", "pinLabel": "PuntoPymes Matriz", "lat": -3.99862, "lng": -79.20105 }]
        }
      }
    }
  },
  "footer": { "…": "ver el mock completo" }
}
```

> En el ejemplo se omiten secciones por brevedad. En el contrato todas las claves de `sections` son obligatorias; para
> ocultar una sección se envía con `"enabled": false`.
