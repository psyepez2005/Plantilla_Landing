# Maqueta de Landing (Angular + Tailwind)

Maqueta de una landing de una sola página, construida a partir del Figma:
https://www.figma.com/design/IncXumUuSDkqoE1uWYb8sb/Plantilla_Landing?node-id=165-3765
(archivo `Plantilla_Landing`, frame `FINAL - Landing - Desktop (1440)`, nodo `165:3765`).

## Contexto del sistema
- La landing final se configura desde un **SetPanel** (panel de administración) que aún está en construcción.
- Todavía no existe backend. La configuración se lee de un JSON mock, pero el código debe quedar listo para cambiar a una API real tocando un solo punto.
- En el prototipo de Figma, al hacer clic en un componente cambia su distribución visual. Eso representa las variantes de diseño que el SetPanel permitirá elegir. En la landing real NO existe ese clic.
- Para la maqueta, cada sección tiene un **botón temporal** que cambia entre sus variantes. Debe poder eliminarse fácilmente.

## Stack
- Última versión estable de Angular (verificar con `npm view @angular/cli version`).
- Componentes standalone, signals, control flow nativo (`@if`, `@for`, `@switch`), `inject()`, `input()`/`output()`, `ChangeDetectionStrategy.OnPush`.
- Tailwind CSS (v4, siguiendo la guía oficial de Angular). Sin Angular Material ni otras librerías de UI.
- Sin SSR. Sin router (una sola página; el navbar usa anclas a las secciones).
- TypeScript estricto. Sin `any`.

## Reglas de arquitectura
1. **Nada de contenido quemado en los componentes.** Textos, imágenes, logos, íconos, enlaces, nombre de la empresa, colores y fuentes salen de `LandingConfig`. Lo único fijo es la estructura del navbar y del footer.
2. **Un solo punto de carga:** `LandingConfigService`. Hoy lee `public/mock/landing-config.json`. Para integrar el backend solo se cambia la URL en `environment` (y, si hace falta, un mapper). Los componentes nunca llaman a `HttpClient`.
3. **Contrato tipado:** todas las interfaces viven en `core/models/landing-config.model.ts` y están documentadas en `docs/contrato-configuracion.md`.
4. **Variantes:** cada sección tiene un campo `layout` en su configuración (`'v1' | 'v2' | ...`). El componente de la sección renderiza la variante con `@switch`. Los datos son los mismos en todas las variantes.
5. **Tema por variables CSS:** `ThemeService` aplica `config.theme` como variables CSS en `:root`, y Tailwind las consume con `@theme`. No usar colores hexadecimales sueltos en las plantillas.
6. **Imágenes e íconos** vienen como URL. Usar el componente `AppImage` con placeholder si falta la URL o falla la carga. Los íconos de interfaz fijos (flechas, menú) son SVG locales.

## Botón temporal de variantes
- Componente `VariantSwitcher` + `VariantStateService`. Visible solo si `environment.showVariantSwitcher === true`.
- Estilo simple y contrastante, independiente del tema. No aparece en navbar ni footer.
- Todo código temporal lleva el comentario `// TEMPORAL: eliminar cuando el SetPanel configure el layout`.
- La variante efectiva de una sección es `override local ?? config.layout`.

## Estructura de carpetas
```
src/app/
  core/
    models/        landing-config.model.ts
    services/      landing-config.service.ts, theme.service.ts, variant-state.service.ts
  shared/
    ui/            app-image, app-button, section-title, icon, variant-switcher
  features/landing/
    landing.page.ts
    layout/        navbar, footer
    sections/      hero, clients, services, success-cases, cta, about, team, testimonials, contact
public/mock/       landing-config.json, images/
docs/              contrato-configuracion.md, variantes.md
```

## Responsive
- Mobile-first con los breakpoints por defecto de Tailwind. Referencia de diseño: 1440 px, contenedor de contenido de 1200 px.
- Verificar en 1440, 1024, 768 y 390 px.
- No inventar contenido ni componentes nuevos. Las secciones se apilan y las cuadrículas bajan columnas. El navbar colapsa a menú.

## Calidad
- `ng build` sin errores ni warnings, y sin errores en consola.
- Comparar cada sección con el Figma (usar el MCP de Figma) antes de darla por terminada.
- Accesibilidad básica: landmarks semánticos, `alt` desde la config, foco visible, carrusel operable con teclado, respetar `prefers-reduced-motion`.

## Git
- Commits pequeños por hito, en español, estilo `feat:`, `chore:`, `docs:`.
- Remoto `origin` ya configurado. No hacer force push.
