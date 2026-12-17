# Animaciones

Fuente: frame `Motion` de la página `Propuesta` del Figma, nodo `375:5860`. El diseño base sigue siendo
`FINAL - Landing - Desktop (1440)`, nodo `165:3765`.

## Cómo está hecho en Figma

`get_motion_context` no devuelve animaciones con keyframes: el frame `Motion` no tiene ninguna. Todo el
movimiento está hecho con **interacciones de prototipo** entre variantes de componentes, que se leyeron con
`get_interaction_context`. Las propiedades que cambian salen de comparar las variantes de origen y de destino.

Hay 9 interacciones en el frame y otras dentro de los componentes:

| Nodo | Disparador | Acción | Transición |
|---|---|---|---|
| Hero `382:6323` → `382:6325` | Al cargar, 100 ms | Cambiar variante | Smart animate, ease-out, 250 ms |
| Clientes `151:1089` → `151:1116` → `151:1143` → vuelta | Al cargar, 15 ms | Cambiar variante, en bucle | Smart animate, `cubic-bezier(0, 0.01, 1, 0.99)`, 10 s cada paso |
| Servicios `382:7706` → `382:7675` → `382:7644` → `382:7642` → `411:9117` → `411:8920` | Al entrar el mouse a la sección | Cadena de 5 cambios de variante | Ver abajo |
| Tarjeta grande de servicio `411:8116` → `411:8119` | Hover | Cambiar variante | No soportada por la API |
| Tarjeta pequeña de servicio `411:8997` → `411:8999` | Hover | Cambiar variante | Smart animate, ease-out, 250 ms |
| Casos, CTA, Sobre nosotros, Cifras, Equipo, Testimonios | Clic | Cambiar variante de layout | Instantánea |

En la cadena de Servicios, la API solo informa el paso `382:7642` → `411:9117`: 100 ms con
`cubic-bezier(0.25, 1, 0.5, 1)`. El último paso es instantáneo y los tres primeros aparecen como no soportados,
sin duración ni curva.

## Inventario

| Elemento | Sección | Disparador | Propiedades | Duración | Easing | Delay |
|---|---|---|---|---|---|---|
| Imagen de fondo | Hero | Carga | opacity 0 → 1 | 250 ms | ease-out | 100 ms |
| Título | Hero | Carga | opacity 0 → 1, translateY 60 px → 0 | 250 ms | ease-out | 100 ms |
| Subtítulo | Hero | Carga | opacity 0 → 1, translateY 60 px → 0 | 250 ms | ease-out | 100 ms |
| Botones | Hero | Carga | translateY 80 px → 0, entran desde un recorte | 250 ms | ease-out | 100 ms |
| Fila de logos | Clientes | Carga, en bucle | translateX, unos 79 px por segundo: 790 px en 10 s | continuo | casi lineal: `cubic-bezier(0, 0.01, 1, 0.99)` | 15 ms |
| Título de sección | Servicios | Entrar a la vista | eyebrow opacity 0 → 1; título opacity 0 → 1 y translateY 60 px → 0 | sin dato | sin dato | por orden |
| Tarjetas grandes | Servicios | Entrar a la vista | opacity 0 → 1, translateY 60 px → 0; la segunda pasa por 40 px | sin dato | sin dato | por orden |
| Tarjetas pequeñas | Servicios | Entrar a la vista | opacity 0 → 1; imagen scale 1.157 → 1; texto translateY 60 px → 0 | sin dato | sin dato | una por una |
| Tarjeta grande | Servicios | Hover | imagen scale 1 → 1.062; título color ink → primary | sin dato | sin dato | 0 |
| Tarjeta pequeña | Servicios | Hover | imagen scale 1 → 1.118; título color ink → primary | 250 ms | ease-out | 0 |
| Cambio de layout | Casos, CTA, Sobre nosotros, Cifras, Equipo, Testimonios | Clic | cambia la distribución | instantáneo | — | — |

En la cadena de Servicios, el orden de entrada es: primera tarjeta grande, segunda tarjeta grande, título,
y luego las tarjetas pequeñas una por una.

## Qué se implementó y cómo

| Animación | Implementación | Valores |
|---|---|---|
| Entrada del hero | `@keyframes lp-rise` y `lp-fade` en CSS. Se aplica al texto, botones e imagen de cada slide, en las dos variantes del hero. Empieza cuando el hero se ve por primera vez: si la página se abre más abajo, espera a que se suba hasta él | 250 ms, ease-out, 100 ms de espera. Botones: 80 px, con fade |
| Marquesina de clientes | La animación CSS que ya existía. Se ajustó la velocidad | 2 s por logo, unos 77 px por segundo en escritorio |
| Entrada de Servicios | Directiva `appReveal` en `shared/ui/reveal`, con IntersectionObserver y clases CSS | 600 ms, `cubic-bezier(0.25, 1, 0.5, 1)`, 120 ms entre elementos |
| Entrada del resto de secciones | Pedido después del Figma: la misma entrada de Servicios en Clientes, Casos de éxito, CTA, Sobre nosotros, Cifras, Equipo, Testimonios y Contacto. El título usa `appReveal` y las listas `appRevealItems`, que escalona a los hijos según cuántos entran juntos | Los mismos valores de Servicios. Solo la primera vez que entran en pantalla |
| Casos de éxito v2 | Pedido después del Figma. El título sube y cada caso llega desde la izquierda o la derecha, alternando: `revealEffect="alternate"` en `appRevealItems` | Los mismos valores de la entrada, desplazamiento lateral de 60 px |
| Cifras, todas las variantes | Pedido después del Figma. Solo los números aparecen y suben; íconos y textos quedan quietos: `revealEffect="none"` y la clase `lp-reveal-rise` en el número | Los mismos valores de la entrada |
| CTA v2 | Pedido después del Figma. El banner "cae" desde el frente: empieza más grande y se ajusta a su tamaño mientras aparece, con la clase `lp-reveal-drop` | scale 1.12 → 1, mismos tiempos de la entrada |
| Cambio de testimonio | Pedido después del Figma. Cada vez que el carrusel cambia, el testimonio vuelve a aparecer y subir. La directiva `appReplayAnimation` reinicia la animación CSS sin volver a crear el elemento, así los puntos no pierden el foco | 600 ms, `cubic-bezier(0.25, 1, 0.5, 1)`; en v2 el segundo testimonio espera 120 ms |
| Hover de tarjetas de Servicios v1 | Transición CSS en la imagen y en el color del título | Grande: scale 1.062. Pequeña: scale 1.118. 250 ms, ease-out |
| Cambio de variante con el botón temporal | Directiva `appVariantFade` en `shared/ui/variant-switcher`, TEMPORAL | Fade de 200 ms con la Web Animations API |

Todas las animaciones mueven solo `transform`, `scale` u `opacity`. La única excepción es el color del
título en el hover, que no provoca reflow.

Las constantes están en `src/styles.css` (`--lp-motion-*`). El orden escalonado se calcula por índice, así que
funciona con cualquier cantidad de servicios. El delay deja de crecer a partir del sexto elemento.

### Reduced motion

- Con `prefers-reduced-motion: reduce`, `appReveal` no oculta nada y el contenido aparece directo.
- La regla global de `styles.css` deja las animaciones y transiciones en 0.01 ms, así que el hero y los hovers
  quedan en su estado final.
- La marquesina ya se detenía y pasaba a desplazamiento manual.
- El fade temporal de variantes no se ejecuta.

### Sin JavaScript

El estado oculto de `appReveal` lo agrega la directiva al iniciarse. Si el JavaScript no corre o no existe
IntersectionObserver, el contenido queda visible. Las animaciones del hero son solo CSS y terminan en el estado
visible.

## Decisiones donde el Figma no alcanza

- **Servicios: tiempos.** La API no expone la duración ni la curva de 3 de los 5 pasos. Se usó la única curva
  conocida de la cadena, `cubic-bezier(0.25, 1, 0.5, 1)`, con 600 ms por elemento y 120 ms entre uno y otro.
  Conviene que el diseñador lo confirme.
- **Servicios: disparador.** En Figma es "al entrar el mouse a la sección", que es como se simula el scroll en
  un prototipo. En la landing se dispara cuando la sección entra en la pantalla.
- **Servicios: orden.** En Figma el título entra después de las tarjetas grandes. Aquí entra primero, en orden
  de lectura. Igual que en Figma, el eyebrow solo aparece y el título además sube 60 px.
- **Servicios en celular.** Las tarjetas que están dentro de un carrusel horizontal aparecen cuando se deslizan
  hasta la pantalla, porque antes el carrusel las oculta.
- **Servicios: otras variantes.** Las variantes de Figma corresponden a la v1. La misma entrada se aplicó a los
  elementos de v2 y v3, para que la sección se comporte igual con cualquier layout. Los hovers solo están en v1,
  que es donde los define el diseño.
- **Servicios: tarjeta grande.** La transición del hover no se puede leer. Se usaron los mismos 250 ms con
  ease-out de la tarjeta pequeña.
- **Hero: botones.** En Figma suben desde fuera de un contenedor recortado, sin cambiar su opacidad. Aquí suben
  80 px con un fade, para no recortar el contenido del hero ni sus anillos de foco.
- **Otras secciones.** Figma solo define la entrada de Servicios. A pedido, se usa la misma en todas las secciones,
  una sola vez. El mapa de Contacto solo aparece, sin subir.
- **Hero: otros slides.** La entrada corre una sola vez al cargar. El cambio de slide conserva el fundido de
  700 ms que ya tenía el carrusel.
- **Cambios de variante.** En Figma son instantáneos. No se implementó una animación final porque el layout lo
  elegirá el SetPanel. Solo hay un fade TEMPORAL de 200 ms al usar el botón de variantes.

## Diferencias de layout entre `Motion` y `FINAL`

Ninguna se aplicó: el layout de `FINAL` manda, y ninguna animación necesitaba estos cambios.

| Diferencia | `Motion` | `FINAL` y la landing actual |
|---|---|---|
| Header | Fuera del cuerpo: 1060 × 80 px en x 192, y 28. Sugiere un header fijo, pero no tiene ninguna interacción ni animación | Flota sobre el hero y se va con el scroll |
| Contenedor | 1064 px en x 188 para Cifras, Contacto y footer; el contenido del hero mide 1056 px | 1200 px |
| Alto del hero | 770 px | 780 px |
| Flechas del hero | Centradas en vertical, a 32 px de cada borde y fuera del contenedor de texto | Como en `FINAL` |
| Sobre nosotros | Dos bloques: textos y cifras | Ya eran dos secciones: `about` y `stats` |
| Servicios | Instancia de 1438 px en x 1. Las tarjetas grandes miden 580 px y las de la tercera fila 373 px, con 40 px de separación | 1200 px y las mismas proporciones |
| Footer | Columnas en x 188, dentro del contenedor de 1064 px | Contenedor de 1200 px |

## Microinteracciones

Pedidas después del Figma, con las referencias de la carpeta `microinteracciones/`. Todas duran 250 ms con ease-out.

| Elemento | Disparador | Efecto |
|---|---|---|
| Texto y botones del hero | Cambio de slide | Repiten su entrada en el slide que llega, con `appReplayAnimation`. El que sale no se anima |
| Botón con borde claro | Hover | Fondo blanco y letras oscuras. Se usa en el hero v1 y en el CTA v1 |
| Casos de éxito v1 y v2 | Hover | El caso marca su borde y su título pasa a color primario; los demás bajan a 70 % de opacidad, con `lp-dim-group` y `lp-dim-item` |
| CTA v2 | Continuo | Brillo de vidrio rojizo que cruza el banner de izquierda a derecha cada 4 s, con `lp-shine`. Pasa también sobre el botón |
| Misión y visión | Hover | El borde se marca |
| Cifras, todas las variantes | Hover | Aparece una línea roja debajo de la cifra y el número pasa a color primario |
| Equipo, todas las variantes | Hover | La foto se acerca 6 % y el nombre pasa a color primario |
| Testimonios, las dos variantes | Hover | El comentario se eleva 4 px, marca su borde y su sombra, aparece una línea roja arriba y el autor pasa a color primario |

- Los colores salen del tema: primario, línea y secundario.
- Con `prefers-reduced-motion`, los cambios son instantáneos y el brillo no se repite.
- En los elementos que tienen una entrada, las transiciones de color se suman a las de la entrada (`--lp-hover-transitions`), para que el hover no herede su espera.

### Segunda tanda

| Elemento | Disparador | Efecto |
|---|---|---|
| Botón con borde oscuro, hero v2 | Hover | Colores invertidos: fondo oscuro y letras claras |
| Servicios v2 y v3 | Hover | Como en v1: la imagen se acerca 6 % y el título pasa a color primario |
| Casos de éxito v3 | Hover | El caso de la lista marca su borde izquierdo y pasa a color primario. La imagen se acerca 4 % |
| CTA v1 | Continuo | Resplandor claro que cruza la banda, el mismo `lp-shine` del CTA v2 con otro color (`--lp-shine-color`) |
| Testimonios v1 y v2 | Automático | Avanzan solos cada 4 s (`autoplayMs` del mock). Se detienen mientras el mouse está sobre un comentario o el foco está en el carrusel, y al seguir esperan solo lo que faltaba. Una barra fina bajo los puntos se llena hasta el siguiente cambio y se detiene con el carrusel |
| Mapa de Contacto | Clic | Los datos de sucursal y los botones del mapa marcan la sucursal elegida; el mapa viaja hasta ella en 1,2 s. Con `prefers-reduced-motion` salta sin animación |

### "Ver más" de Servicios

Tomado del Figma: componente `Tarjeta Ver más` (`503:2333` y su estado Hover `503:2350`) y la vista `Servicios - Listado (1440)` (`454:2245`).

| Elemento | Disparador | Efecto |
|---|---|---|
| Tarjeta "Ver más", v1 y v2 | Hover | El velo oscuro pasa a rojo, el mosaico se acerca 10 % y el "+" gira y cambia por una flecha ↗. El título pasa a color primario |
| Enlace "Ver más +", v3 | Hover | Pasa a color primario y el "+" gira 90° |
| Vista de todos los servicios | Scroll | El título y cada fila aparecen y suben, uno tras otro |
| Filas de la vista | Hover | Igual que Casos de éxito: el borde se marca, la foto se acerca 6 %, el título pasa a color primario y las demás filas se apagan un poco |
| "Volver al inicio" | Hover | La flecha se mueve un poco a la izquierda |

En Figma el hover de la tarjeta dura 744 ms (v1) y 250 ms (v2). Se usó 250 ms en las dos, como el resto de los hovers.
