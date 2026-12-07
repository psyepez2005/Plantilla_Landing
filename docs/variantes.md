# Inventario del diseño y catálogo de variantes

Fuente: Figma `Plantilla_Landing`, página **Propuesta**, frame `FINAL - Landing - Desktop (1440)` (nodo `165:3765`).
Las variantes de cada sección se tomaron de los *component sets* de la misma página (y del set de Hero de la página
**Landing**). La página **Landing - Mobile** (`264:774`) se usó como referencia del responsive.

## 1. Tokens

### Colores (tema por defecto)

| Token (`theme.colors`) | Valor | Origen en Figma | Uso |
|---|---|---|---|
| `primary` | `#c8202f` | `color/primary` | Botón primario, ítem de nav activo, flechas |
| `primaryDark` | `#a21726` | `color/primary-dark` | Fondo del CTA "banner grande" |
| `accent` | `#d51f36` | `Billing/primary/600` | Eyebrows, números, cargos, íconos |
| `ink` | `#1a1a1c` | `color/ink` | Texto principal, franja de derechos del footer |
| `heading` | `#0f172a` | (hex suelto en títulos) | Títulos H2 de sección, tooltip del mapa |
| `body` | `#2a2a2c` | `color/surface-dark` como texto | Párrafos secundarios |
| `muted` | `#6e6e73` | `color/muted` | Etiquetas de cifras, cargos |
| `secondary` | `#808285` | `color/secondary` | Íconos neutros, texto del logo |
| `line` | `#e2e2e5` | `color/line` | Bordes y divisores |
| `surface` | `#ffffff` | `color/white` | Fondo base |
| `surfaceAlt` | `#f4f4f5` | `color/bg-alt` | Fondos alternos y tarjetas grises |
| `surfaceDark` | `#2a2a2c` | `color/surface-dark` | Footer, CTA "banner pequeño" |
| `onDark` | `#ffffff` | `color/white` | Texto sobre fondos oscuros o primarios |
| `overlayStart` / `overlayMiddle` / `overlayEnd` | `#0f172a` / `#18181b` / `#991b1b` | Degradado del hero | Capa sobre la foto del hero |

### Tipografía

| Token (`theme.fonts`) | Familia | Uso |
|---|---|---|
| `body` | Montserrat | Texto general, botones, nav |
| `heading` | Montserrat | Títulos |
| `label` | Inter | Eyebrows ("NUESTRO SERVICIOS", "CASOS DE ÉXITO"…) |
| `accent` | Plus Jakarta Sans | Títulos de tarjeta en Servicios v2 y etiqueta del pin del mapa |

Escala (Figma *text styles*):

| Estilo | Tamaño / interlineado | Peso | Tracking |
|---|---|---|---|
| Display/H1 (hero) | 60 / 64 | 700 | 0 |
| H2 de sección | 36 / 40 | 700 | -0.9px |
| Heading/H2 | 40 / 48 | 700 | 0 |
| Heading/H3 | 24 / 32 | 700 | 0 |
| Heading/H4 | 18 / 26 | 600 | 0 |
| Stat/Number | 56 / 64 | 700 | 0 |
| Heading/Section (título con líneas) | 16 / 24 | 700 | 10% |
| Eyebrow | 12 / 20 (Inter) | 600 | 14% |
| Label/Button | 14 / 20 | 700 | 8% |
| Label/Nav | 13 / 20 | 700 | 6% |
| Body/Large | 18 / 30 | 400 | 0 |
| Body/Regular | 16 / 26 | 400 | 0 |
| Body/Small | 14 / 22 | 400 | 0 |

### Radios (`theme.radii`)

`sm` 4px (botones, flechas) · `md` 8px (imágenes pequeñas) · `lg` 16px (tarjetas) · `xl` 24px (franja CTA).
El header usa 12px (fijo de estructura).

### Sombras y espaciados

- Header: `0 8px 24px rgba(0,0,0,.12)`. Tarjeta de testimonio amplia: `0 12px 32px rgba(0,0,0,.08)`.
- Escala de espaciado `space/*`: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 120. Contenedor de 1200px con
  márgenes laterales de 120px a 1440px.

## 2. Variantes por sección

La variante efectiva de una sección es `override del botón temporal ?? config.sections.<sección>.layout`.

| Sección (`sections.*`) | Component set en Figma | Variantes | Usada en el frame FINAL |
|---|---|---|---|
| `hero` | `Hero · Banner inicial` (107:273) | `v1` Banner completo · `v2` Banner con texto abajo | `v1` |
| `clients` | `Companias Confianza` (151:1088) | `v1` Marquesina de logos | `v1` |
| `services` | `Servicios` (180:5632) | `v1` Bento · `v2` Tarjetas horizontales · `v3` Una card grande | `v1` |
| `successCases` | `Casos de exito` (187:6726) | `v1` Bento Asimétrico · `v2` Editorial Abierto · `v3` Spotlight Interactivo | `v2` |
| `cta` | `CTA` (193:7816) | `v1` banner grande · `v2` banner pequeño | `v2` |
| `about` | `Bloques de texto` (180:5396) | `v1` Centrado (`New value`) · `v2` Editorial asimétrico · `v3` Tres columnas · `v4` Asimétrico invertido | `v1` |
| `stats` | `Sobre nosotros · KPIs` (115:605) | `v1` Fila con separadores · `v2` Tarjetas verticales · `v3` Tarjetas con ícono | `v1` |
| `team` | `Equipo` (193:7568) | `v1` Fotos grandes · `v2` Tarjeta centrado · `v3` Avatar y texto | `v1` |
| `testimonials` | `Testimonios` (193:7775) | `v1` Carta Amplia · `v2` Lista horizontal | `v2` |
| `contact` | — (frame) | `v1` Datos + mapa | `v1` |

### Qué cambia en cada una

- **Hero**
  - `v1`: foto a pantalla completa con degradado oscuro→rojo; texto a la izquierda; flechas laterales.
  - `v2`: la foto ocupa la mitad superior; el texto pasa debajo sobre fondo claro, con el botón secundario en contorno
    oscuro. Las flechas suben a la franja de la foto.
- **Clientes**: los tres "estados" del set (`Default`, `Variant2`, `Variant3`) son la misma tira de logos desplazada:
  representan la animación de una marquesina, no distribuciones distintas. Se implementa una sola variante animada
  (se detiene con `prefers-reduced-motion`). No lleva botón.
- **Servicios**
  - `v1`: 2 tarjetas grandes arriba y 3 abajo; imagen redondeada y texto debajo, sin fondo.
  - `v2`: bento asimétrico de tarjetas grises (8/12 + 4/12 arriba a la izquierda, una ancha debajo y dos apiladas a la
    derecha) con barra roja junto al título.
  - `v3`: un servicio destacado (imagen + texto grande) con selector por pestañas y flechas anterior/siguiente.
- **Casos de éxito**
  - `v1`: 3 tarjetas blancas con imagen arriba.
  - `v2`: filas blancas con número, título, descripción e imagen pequeña a la derecha.
  - `v3`: lista numerada a la izquierda; el caso activo se expande (borde rojo y descripción) y su imagen se muestra a la
    derecha. Interactivo con clic y teclado.
- **CTA**
  - `v1`: banda completa en `primaryDark`, texto centrado y botón en contorno blanco.
  - `v2`: tarjeta oscura redondeada sobre fondo gris, texto a la izquierda y botón primario a la derecha.
- **Sobre nosotros (bloques de texto)**
  - `v1`: encabezado centrado y dos tarjetas (Misión / Visión) lado a lado.
  - `v2`: encabezado a la izquierda y tarjetas apiladas a la derecha.
  - `v3`: encabezado arriba y tres tarjetas; la descripción se convierte en la primera tarjeta ("Quiénes somos").
  - `v4`: como `v2` pero con las tarjetas a la izquierda y el encabezado a la derecha.
- **Cifras**
  - `v1`: fila con divisores; número grande con ícono al lado.
  - `v2`: tarjetas con número, ícono debajo y etiqueta centrada.
  - `v3`: tarjetas con ícono arriba, número y etiqueta alineados a la izquierda.
- **Equipo**
  - `v1`: fotos grandes verticales con nombre y cargo debajo.
  - `v2`: tarjetas con borde, foto circular y texto centrado.
  - `v3`: avatar circular con nombre (mayúsculas) y cargo al lado.
- **Testimonios**
  - `v1`: una tarjeta amplia centrada (avatar, comillas, cita, autor) con puntos de paginación.
  - `v2`: dos tarjetas lado a lado (cita arriba, autor con avatar abajo) y puntos de paginación.

## 3. Componentes reutilizables (`src/app/shared/ui`)

| Componente | Figma | Notas |
|---|---|---|
| `AppButton` | `Botón` (Primario, Contorno, Contorno claro) | Enlace con estilo `primary`, `outline-dark` u `outline-light` |
| `SectionTitle` | `Título de sección` + bloque eyebrow/título | Modos `eyebrow` (eyebrow + H2) y `lined` (línea · TÍTULO · línea) |
| `ContactItem` | `Dato de contacto` | Ícono 24px + etiqueta en negrita + valor |
| `SocialLink` | `Red social` | Círculo de 44px con borde y el ícono de la red |
| `NavItem` | `Nav/Ítem` (Normal / Activo) | Implementado dentro del navbar (estructura fija) |
| `Icon` | `Icono/*` | Solo íconos de interfaz fijos (flechas, menú, cerrar, comillas, imagen, pin) en SVG local |
| `AppImage` | `IMG / …` | Imagen con placeholder neutro si falta la URL o falla la carga |

## 4. Assets

Exportados a `public/mock/images/`:

- `brand/`: logo horizontal a color (header) y con texto blanco (footer), en SVG.
- `hero/`, `services/`, `cases/`, `team/`, `testimonials/`: fotos reales del diseño (PNG/JPG, algunas optimizadas).
- `clients/`: los 24 logos de empresas.
- `icons/`: íconos de contenido (ubicación, teléfono, correo, reloj, redes sociales, cifras). Vienen como URL en la
  configuración.

Los nodos `IMG / Galería 1` y `IMG / Galería 2` del footer son placeholders (`reemplazar con foto`): en el mock su URL
es `null` y `AppImage` muestra el placeholder local.
