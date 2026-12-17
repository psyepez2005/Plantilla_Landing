import { DOCUMENT } from '@angular/common';
import { Injectable, Injector, afterNextRender, inject, signal } from '@angular/core';

/** Vistas de la página. La landing es la principal; la otra lista todos los servicios. */
export type PageView = 'landing' | 'services';

/**
 * Dirección de la vista de servicios. Empieza con "/" para no confundirse con las anclas de las secciones.
 * Es parte del código, no del contenido: el backend no la cambia.
 */
export const SERVICES_VIEW_HASH = '#/servicios';

/**
 * Elige qué vista mostrar según la dirección, sin usar el router de Angular.
 * Al volver a la landing con un ancla, por ejemplo desde el menú, baja hasta esa sección.
 */
@Injectable({ providedIn: 'root' })
export class ViewService {
  private readonly document = inject(DOCUMENT);
  private readonly window = this.document.defaultView;
  private readonly injector = inject(Injector);
  private readonly view = signal<PageView>(this.viewFromHash());

  readonly current = this.view.asReadonly();

  constructor() {
    this.window?.addEventListener('hashchange', () => this.onHashChange());
  }

  private onHashChange(): void {
    const next = this.viewFromHash();
    if (next === this.view()) {
      return;
    }
    this.view.set(next);
    // Espera a que la nueva vista se dibuje antes de moverse por la página.
    afterNextRender(() => {
      const anchor = next === 'landing' ? this.window?.location.hash.slice(1) : '';
      const target = anchor ? this.document.getElementById(anchor) : null;
      if (target) {
        target.scrollIntoView();
      } else {
        this.window?.scrollTo(0, 0);
      }
    }, { injector: this.injector });
  }

  private viewFromHash(): PageView {
    return this.window?.location.hash === SERVICES_VIEW_HASH ? 'services' : 'landing';
  }
}
