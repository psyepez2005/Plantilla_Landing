import { DOCUMENT } from '@angular/common';
import { DestroyRef, Directive, ElementRef, afterNextRender, effect, inject, input, numberAttribute } from '@angular/core';

/** Espera entre un elemento y el siguiente cuando aparecen juntos. */
const STAGGER_MS = 120;
/** A partir de este puesto la espera deja de crecer, así las listas largas no tardan de más. */
const MAX_STAGGER_STEPS = 5;

function staggerDelay(order: number): string {
  return `${Math.min(order, MAX_STAGGER_STEPS) * STAGGER_MS}ms`;
}

/**
 * Crea el observador que marca como visibles los elementos que entran en la pantalla, una sola vez.
 * Devuelve null si el navegador no puede observarlos o si el usuario pidió menos movimiento:
 * en ese caso no se oculta nada y el contenido aparece directo.
 * onEnter recibe los elementos que entraron juntos, en el orden de la página.
 */
function createRevealObserver(onEnter?: (elements: HTMLElement[]) => void): IntersectionObserver | null {
  const win = inject(DOCUMENT).defaultView;
  if (!win || !('IntersectionObserver' in win) || win.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return null;
  }
  // En los carruseles horizontales del celular, cada tarjeta aparece cuando se desliza hasta ella.
  const observer = new IntersectionObserver(
    (entries) => {
      const entered = entries
        .filter((entry) => entry.isIntersecting)
        .map((entry) => entry.target as HTMLElement)
        .sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
      onEnter?.(entered);
      for (const element of entered) {
        element.classList.add('lp-revealed');
        observer.unobserve(element);
      }
    },
    { rootMargin: '0px 0px -10% 0px' },
  );
  inject(DestroyRef).onDestroy(() => observer.disconnect());
  return observer;
}

/**
 * Hace aparecer el elemento cuando entra en la pantalla, con las clases de styles.css.
 * El número indica su orden dentro del grupo y define cuánto espera.
 */
@Directive({
  selector: '[appReveal]',
  host: {
    '[style.--lp-reveal-delay]': 'delay()',
  },
})
export class Reveal {
  readonly order = input(0, { alias: 'appReveal', transform: (value: unknown) => numberAttribute(value, 0) });

  protected delay(): string {
    return staggerDelay(this.order());
  }

  constructor() {
    const element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const observer = createRevealObserver();
    if (observer) {
      element.classList.add('lp-reveal');
      afterNextRender(() => observer.observe(element));
    }
  }
}

/**
 * Cómo entra cada hijo de una lista:
 * up sube, alternate llega desde la izquierda y la derecha alternando,
 * none no se mueve y solo anima lo que tenga adentro con lp-reveal-rise.
 */
export type RevealItemsEffect = 'up' | 'alternate' | 'none';

/**
 * Hace aparecer, uno tras otro, los elementos hijos de una lista cuando entran en la pantalla.
 * La espera se calcula según cuántos entran juntos, así que sirve para listas de cualquier tamaño.
 */
@Directive({ selector: '[appRevealItems]' })
export class RevealItems {
  readonly first = input(0, { alias: 'appRevealItems', transform: (value: unknown) => numberAttribute(value, 0) });
  readonly effect = input<RevealItemsEffect>('up', { alias: 'revealEffect' });

  constructor() {
    const container = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const observer = createRevealObserver((elements) =>
      elements.forEach((element, index) => element.style.setProperty('--lp-reveal-delay', staggerDelay(this.first() + index))),
    );
    if (!observer) {
      return;
    }
    afterNextRender(() => {
      Array.from(container.children).forEach((child, index) => {
        if (child instanceof HTMLElement) {
          child.classList.add('lp-reveal', this.effectClass(index));
          observer.observe(child);
        }
      });
    });
  }

  private effectClass(index: number): string {
    switch (this.effect()) {
      case 'alternate':
        return index % 2 === 0 ? 'lp-reveal-left' : 'lp-reveal-right';
      case 'none':
        return 'lp-reveal-trigger';
      default:
        return 'lp-reveal-up';
    }
  }
}

/**
 * Vuelve a reproducir las animaciones CSS del elemento cada vez que cambia el valor indicado,
 * por ejemplo al pasar al siguiente testimonio. El elemento no se vuelve a crear, así no se pierde el foco.
 * Si el nuevo valor es null o false no se reproduce: sirve para animar solo el slide que entra y no el que sale.
 */
@Directive({ selector: '[appReplayAnimation]' })
export class ReplayAnimation {
  readonly trigger = input.required<unknown>({ alias: 'appReplayAnimation' });

  constructor() {
    const element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    let previous: unknown;
    let first = true;
    effect(() => {
      const value = this.trigger();
      if (!first && value !== previous && value !== null && value !== false) {
        for (const animation of element.getAnimations()) {
          animation.cancel();
          animation.play();
        }
      }
      first = false;
      previous = value;
    });
  }
}
