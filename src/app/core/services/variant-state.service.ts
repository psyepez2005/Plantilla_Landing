// TEMPORAL: eliminar cuando el SetPanel configure el layout
import { Injectable, signal } from '@angular/core';
import { AnyLayout, SECTION_LAYOUTS, SectionKey } from '../models/landing-config.model';

/**
 * Guarda el override local de variante por sección (botón temporal de la maqueta).
 * La variante efectiva es `override ?? config.layout`.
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
