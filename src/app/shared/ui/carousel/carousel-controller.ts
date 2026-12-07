import { DOCUMENT } from '@angular/common';
import { computed, effect, inject, signal } from '@angular/core';

/**
 * Estado de un carrusel o selector: índice activo, navegación cíclica y autoplay opcional.
 * El autoplay se pausa con hover/foco y no corre si el usuario pide `prefers-reduced-motion`.
 * Debe crearse en un contexto de inyección (inicializador de campo de un componente).
 */
export class CarouselController {
  private readonly selected = signal(0);
  private readonly paused = signal(false);
  private readonly reducedMotion =
    inject(DOCUMENT).defaultView?.matchMedia('(prefers-reduced-motion: reduce)').matches ?? false;

  /** Índice activo, siempre dentro del rango aunque cambie la cantidad de elementos. */
  readonly index = computed(() => {
    const count = this.count();
    return count ? Math.min(this.selected(), count - 1) : 0;
  });
  readonly autoplaying = computed(() => {
    const ms = this.autoplayMs();
    return !!ms && ms > 0 && this.count() > 1 && !this.reducedMotion;
  });

  constructor(
    private readonly count: () => number,
    private readonly autoplayMs: () => number | undefined = () => undefined,
  ) {
    effect((onCleanup) => {
      if (!this.autoplaying() || this.paused()) {
        return;
      }
      const id = setInterval(() => this.next(), this.autoplayMs());
      onCleanup(() => clearInterval(id));
    });
  }

  go(index: number): void {
    const count = this.count();
    if (count) {
      this.selected.set(((index % count) + count) % count);
    }
  }

  next(): void {
    this.go(this.index() + 1);
  }

  previous(): void {
    this.go(this.index() - 1);
  }

  pause(): void {
    this.paused.set(true);
  }

  resume(): void {
    this.paused.set(false);
  }
}
