// TEMPORAL: eliminar cuando el SetPanel configure el layout
import { Injectable, signal } from '@angular/core';
import { AnyLayout, SECTION_LAYOUTS, SectionKey } from '../models/landing-config.model';

/**
 * Guarda la variante elegida con el botón temporal en cada sección.
 * Si no se eligió ninguna, se usa la que indica la configuración.
 */
@Injectable({ providedIn: 'root' })
export class VariantStateService {
  private readonly overrides = signal<Partial<Record<SectionKey, AnyLayout>>>({});

  override(section: SectionKey): AnyLayout | undefined {
    return this.overrides()[section];
  }

  next(section: SectionKey, current: AnyLayout): void {
    const layouts: readonly AnyLayout[] = SECTION_LAYOUTS[section];
    const index = layouts.indexOf(current);
    const nextLayout = layouts[(index + 1) % layouts.length];
    this.overrides.update((state) => ({ ...state, [section]: nextLayout }));
  }
}
