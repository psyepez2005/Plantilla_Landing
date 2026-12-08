// TEMPORAL: eliminar cuando el SetPanel configure el layout
import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { AnyLayout, SECTION_LAYOUTS, SectionKey } from '../../../core/models/landing-config.model';
import { VariantStateService } from '../../../core/services/variant-state.service';

/**
 * Botón temporal de la maqueta para alternar la variante de una sección.
 * Estilo propio (no usa el tema) para que siempre contraste. Solo se muestra si la sección tiene más de una variante.
 */
@Component({
  selector: 'app-variant-switcher',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'absolute right-2 z-60',
    '[class]': "belowNavbar() ? 'top-[84px] lg:top-[116px]' : 'top-2'",
  },
  template: `
    @if (total() > 1) {
      <button
        type="button"
        class="rounded-full border-2 border-yellow-400 bg-gray-900 px-3 py-1.5 font-mono text-xs font-bold text-yellow-400 shadow-lg hover:bg-gray-800"
        [attr.aria-label]="'Cambiar variante de ' + section() + ' (' + position() + ' de ' + total() + ')'"
        (click)="state.next(section(), current())"
      >
        Variante {{ position() }}/{{ total() }}
      </button>
    }
  `,
})
export class VariantSwitcher {
  readonly section = input.required<SectionKey>();
  readonly current = input.required<AnyLayout>();
  /** En el hero se baja para no tapar el navbar flotante. */
  readonly belowNavbar = input<boolean>(false);

  protected readonly state = inject(VariantStateService);
  private readonly layouts = computed<readonly AnyLayout[]>(() => SECTION_LAYOUTS[this.section()]);
  protected readonly total = computed(() => this.layouts().length);
  protected readonly position = computed(() => this.layouts().indexOf(this.current()) + 1);
}
