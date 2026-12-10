import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * Títulos de las secciones. Hay dos estilos:
 * - eyebrow: texto pequeño en mayúsculas sobre el título. Se usa en Servicios, Casos, Equipo, Sobre nosotros y Contacto.
 * - lined: título en mayúsculas entre dos líneas. Se usa en Clientes y Testimonios.
 */
@Component({
  selector: 'app-section-title',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  template: `
    @if (mode() === 'lined') {
      <div class="flex items-center gap-4 md:gap-6">
        <span class="h-px min-w-4 flex-1 bg-line" aria-hidden="true"></span>
        <h2 class="text-center text-xs leading-5 font-bold tracking-[0.1em] text-ink uppercase md:text-base md:leading-6" [id]="headingId()">
          {{ title() }}
        </h2>
        <span class="h-px min-w-4 flex-1 bg-line" aria-hidden="true"></span>
      </div>
    } @else {
      <div class="flex flex-col gap-4 md:gap-6" [class]="alignClass[align()]">
        @if (eyebrow()) {
          <p class="text-eyebrow text-accent">{{ eyebrow() }}</p>
        }
        <h2 class="lp-reveal-up text-section-title text-heading" [id]="headingId()">{{ title() }}</h2>
      </div>
    }
  `,
})
export class SectionTitle {
  readonly title = input.required<string>();
  readonly eyebrow = input<string>('');
  readonly mode = input<'eyebrow' | 'lined'>('eyebrow');
  /** center-md: a la izquierda en celular y centrado en pantallas más grandes. */
  readonly align = input<'start' | 'center' | 'center-md'>('start');
  readonly headingId = input<string | null>(null);

  protected readonly alignClass = {
    start: '',
    center: 'items-center text-center',
    'center-md': 'md:items-center md:text-center',
  } as const;
}
