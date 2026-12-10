import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { TextBlock } from '../../../../core/models/landing-config.model';

/** Tarjeta gris de Sobre nosotros: título en mayúsculas con una línea y un párrafo. */
@Component({
  selector: 'app-text-block-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block h-full' },
  template: `
    <article
      class="flex h-full flex-col gap-4 rounded-lg border border-transparent bg-surface-alt p-6 transition-colors duration-(--lp-motion-hover-duration) ease-out hover:border-secondary/50"
    >
      <div class="flex items-center gap-6">
        <h3 class="text-heading-section text-ink">{{ block().title }}</h3>
        <span class="h-px flex-1 bg-line" aria-hidden="true"></span>
      </div>
      <p class="text-base leading-[26px] text-body">{{ block().text }}</p>
    </article>
  `,
})
export class TextBlockCard {
  readonly block = input.required<TextBlock>();
}
