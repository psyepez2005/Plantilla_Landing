import { DOCUMENT } from '@angular/common';
import { computed, effect, inject, signal } from '@angular/core';

/**
 * Controla qué elemento se muestra en un carrusel, cómo se pasa al siguiente o al anterior y si avanza solo.
 * Se detiene al pasar el mouse o usar el teclado y, al seguir, espera solo el tiempo que faltaba.
 * No avanza solo si el usuario pidió menos movimiento.
 * Debe crearse al declarar las propiedades de un componente.
 */
export class CarouselController {
  private readonly selected = signal(0);
  private readonly isPaused = signal(false);
  private readonly reducedMotion =
    inject(DOCUMENT).defaultView?.matchMedia('(prefers-reduced-motion: reduce)').matches ?? false;
  /** Tiempo que faltaba para avanzar cuando se detuvo. Null si hay que esperar el tiempo completo. */
  private remainingMs: number | null = null;
  private startedAt = 0;

  /** Posición actual. Nunca se sale de la lista aunque cambie la cantidad de elementos. */
  readonly index = computed(() => {
    const count = this.count();
    return count ? Math.min(this.selected(), count - 1) : 0;
  });
  readonly autoplaying = computed(() => {
    const ms = this.autoplayMs();
    return !!ms && ms > 0 && this.count() > 1 && !this.reducedMotion;
  });
  /** Si el avance automático está detenido, por ejemplo con el mouse encima. */
  readonly paused = this.isPaused.asReadonly();

  constructor(
    private readonly count: () => number,
    private readonly autoplayMs: () => number | undefined = () => undefined,
  ) {
    effect((onCleanup) => {
      // Cada cambio de elemento vuelve a empezar la cuenta.
      this.index();
      const total = this.autoplayMs() ?? 0;
      if (!this.autoplaying() || this.isPaused()) {
        return;
      }
      const wait = this.remainingMs ?? total;
      this.startedAt = performance.now() - (total - wait);
      const id = setTimeout(() => this.next(), wait);
      onCleanup(() => clearTimeout(id));
    });
  }

  go(index: number): void {
    const count = this.count();
    if (count) {
      this.remainingMs = null;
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
    if (this.isPaused()) {
      return;
    }
    if (this.autoplaying()) {
      const total = this.autoplayMs() ?? 0;
      this.remainingMs = Math.max(0, total - (performance.now() - this.startedAt));
    }
    this.isPaused.set(true);
  }

  resume(): void {
    this.isPaused.set(false);
  }
}
