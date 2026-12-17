# Landing Punto Pymes (maqueta)

Maqueta de una landing de una sola página en **Angular 22 + Tailwind CSS v4**, construida a partir del Figma
`Plantilla_Landing` (frame `FINAL - Landing - Desktop (1440)`).

Todo el contenido (textos, imágenes, enlaces, colores y fuentes) sale de un JSON de configuración. Hoy ese JSON es un
mock; cuando exista el backend del SetPanel solo hay que cambiar la URL.

## Cómo correrlo

```bash
npm install
npm start          # http://localhost:4200
npm run build      # compilación de producción en dist/
```

## De mock a API

La configuración se carga en un único punto: `src/app/core/services/landing-config.service.ts`.

1. Cambia `landingConfigUrl` en `src/environments/environment.ts` por la URL del endpoint.
2. Si la respuesta del backend no tiene exactamente la forma de `LandingConfig`, adapta
   `src/app/core/services/landing-config.mapper.ts`.

Ningún componente llama a `HttpClient`. El contrato está documentado en `docs/contrato-configuracion.md`.

## Botón temporal de variantes

Cada sección con más de una variante muestra un botón amarillo con el número de la variante actual en su esquina superior derecha. Sirve para revisar
los diseños mientras el SetPanel no existe.

- Para ocultarlo: `showVariantSwitcher: false` en `src/environments/environment.ts`.
- Para eliminarlo del todo: borra `src/app/shared/ui/variant-switcher/`,
  `src/app/core/services/variant-state.service.ts` y los usos marcados con
  `// TEMPORAL: eliminar cuando el SetPanel configure el layout` (solo en `landing.page.ts`/`.html`). Eso incluye
  el fundido `appVariantFade`, que vive en la misma carpeta.

El catálogo de variantes está en `docs/variantes.md`.

## Animaciones

Las animaciones salen del frame `Motion` del Figma y están descritas en `docs/animaciones.md`: entrada del hero,
marquesina de clientes, aparición de cada sección al hacer scroll con las directivas `appReveal` y `appRevealItems`,
y hover de las tarjetas de Servicios.
Son CSS, solo mueven `transform` y `opacity`, y se desactivan con `prefers-reduced-motion`.

## Vista de todos los servicios

Si `sections.services.data.seeAll` existe, la sección Servicios muestra "Ver más" y lleva a una segunda vista con
todos los servicios, en `#/servicios`. No usa el router de Angular: `ViewService` lee la dirección y elige la vista.
Los enlaces del menú en esa vista vuelven a la landing y bajan a la sección elegida.

## Estructura

```
src/app/
  core/models/          landing-config.model.ts (contrato y catálogo de layouts)
  core/services/        landing-config.service.ts (+ mapper), theme.service.ts, view.service.ts, variant-state.service.ts
  shared/ui/            app-image, app-button, section-title, icon, contact-item, social-link,
                        carousel (controlador), variant-switcher
  features/landing/     landing.page, layout/ (navbar, footer), sections/ (una carpeta por sección)
  features/services-list/  vista con todos los servicios
public/mock/            landing-config.json + images/
docs/                   contrato-configuracion.md, variantes.md
```

## Notas

- **Tema:** `ThemeService` escribe `config.theme` como variables `--lp-*` en `:root`; `src/styles.css` las expone a
  Tailwind (`bg-primary`, `font-label`, `rounded-lg`…). Las plantillas no usan colores hexadecimales.
- **Mapa:** Leaflet + OpenStreetMap, sin API key. Se carga de forma diferida. La URL de tiles y la atribución de OSM
  son lo único fijo del componente (lo exige la licencia).
- **Accesibilidad:** landmarks (`header`, `nav`, `main`, `footer`), `alt` desde la config, foco visible, carruseles
  operables con teclado (flechas ←/→, botones con `aria-label`) y autoplay desactivado con `prefers-reduced-motion`.
- **Responsive:** mobile-first, revisado en 390, 768, 1024 y 1440 px, tomando como referencia la página
  `Landing - Mobile` del Figma.
