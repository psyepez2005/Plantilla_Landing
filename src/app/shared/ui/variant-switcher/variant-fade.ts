// TEMPORAL: eliminar cuando el SetPanel configure el layout
import { DOCUMENT } from '@angular/common';
import { Directive, ElementRef, effect, inject, input, untracked } from '@angular/core';
import { AnyLayout } from '../../../core/models/landing-config.model';

/** Duración del fundido al cambiar de variante con el botón temporal. */
const FADE_MS = 200;

/**
 * Fundido simple cuando cambia la variante de una sección con el botón temporal.
 * No es la animación final: el cambio de variante lo hará el SetPanel.
 */
@Directive({ selector: '[appVariantFade]' })
export class VariantFade {
  readonly layout = input.required<AnyLayout>({ alias: 'appVariantFade' });

  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly window = inject(DOCUMENT).defaultView;
  private previous: AnyLayout | null = null;

  constructor() {
    effect(() => {
      const layout = this.layout();
      const changed = this.previous !== null && this.previous !== layout;
      this.previous = layout;
      if (changed) {
        untracked(() => this.fade());
      }
    });
  }

  private fade(): void {
    if (!this.window || this.window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    this.element.animate([{ opacity: 0 }, { opacity: 1 }], { duration: FADE_MS, easing: 'ease-out' });
  }
}
