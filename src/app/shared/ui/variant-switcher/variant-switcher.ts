// TEMPORAL: eliminar cuando el SetPanel configure el layout
import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { AnyLayout, SECTION_LAYOUTS, SectionKey } from '../../../core/models/landing-config.model';
import { VariantStateService } from '../../../core/services/variant-state.service';

/**
 * Botón temporal para cambiar la variante de una sección.
 * Tiene colores propios para que siempre se vea. Solo aparece si la sección tiene más de una variante.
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
        class="flex size-8 items-center justify-center rounded-full bg-yellow-400 font-mono text-sm font-bold text-black shadow-lg hover:bg-yellow-300"
        [attr.aria-label]="'Cambiar variante de ' + section() + ' (' + position() + ' de ' + total() + ')'"
        (click)="state.next(section(), current())"
      >
        {{ position() }}
      </button>
    }
  `,
})
export class VariantSwitcher {
  readonly section = input.required<SectionKey>();
  readonly current = input.required<AnyLayout>();
  /** En la portada se baja un poco para no tapar el menú. */
  readonly belowNavbar = input<boolean>(false);

  protected readonly state = inject(VariantStateService);
  private readonly layouts = computed<readonly AnyLayout[]>(() => SECTION_LAYOUTS[this.section()]);
  protected readonly total = computed(() => this.layouts().length);
  protected readonly position = computed(() => this.layouts().indexOf(this.current()) + 1);
}
