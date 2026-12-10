import { DOCUMENT } from '@angular/common';
import { DestroyRef, Directive, ElementRef, afterNextRender, inject, input, numberAttribute } from '@angular/core';

/** Espera entre un elemento y el siguiente cuando aparecen juntos. */
const STAGGER_MS = 120;
/** A partir de este puesto la espera deja de crecer, así las listas largas no tardan de más. */
const MAX_STAGGER_STEPS = 5;

/**
 * Hace aparecer el elemento cuando entra en la pantalla, con un fundido y las clases de styles.css.
 * El número indica su orden dentro del grupo y define cuánto espera.
 * Solo oculta el elemento cuando el navegador puede mostrarlo después, y no lo oculta si el usuario pidió menos movimiento.
 */
@Directive({
  selector: '[appReveal]',
  host: {
    '[style.--lp-reveal-delay.ms]': 'delay()',
  },
})
export class Reveal {
  readonly order = input(0, { alias: 'appReveal', transform: (value: unknown) => numberAttribute(value, 0) });

  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly window = inject(DOCUMENT).defaultView;

  protected delay(): number {
    return Math.min(this.order(), MAX_STAGGER_STEPS) * STAGGER_MS;
  }

  constructor() {
    const observer = this.createObserver();
    if (!observer) {
      return;
    }
    this.element.classList.add('lp-reveal');
    afterNextRender(() => observer.observe(this.element));
    inject(DestroyRef).onDestroy(() => observer.disconnect());
  }

  private createObserver(): IntersectionObserver | null {
    const win = this.window;
    if (!win || !('IntersectionObserver' in win) || win.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return null;
    }
    // En los carruseles horizontales del celular, cada tarjeta aparece cuando se desliza hasta ella.
    return new IntersectionObserver(
      (entries, observer) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('lp-revealed');
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: '0px 0px -10% 0px' },
    );
  }
}
