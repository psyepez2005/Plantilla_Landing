import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { SectionLayout, StatsData } from '../../../../core/models/landing-config.model';
import { AppImage } from '../../../../shared/ui/app-image/app-image';
import { RevealItems } from '../../../../shared/ui/reveal/reveal';

/**
 * Cifras de la empresa.
 * v1: una fila con líneas separadoras, número e ícono al lado.
 * v2: tarjetas con número, ícono y texto centrados.
 * v3: tarjetas con ícono arriba, alineadas a la izquierda.
 */
@Component({
  selector: 'app-stats-section',
  imports: [AppImage, RevealItems],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  template: `
    <section [id]="anchorId()" class="bg-surface pt-4 pb-14 md:pt-0 md:pb-20">
      <div class="container-lp">
        @switch (layout()) {
          @case ('v1') {
            <dl class="grid grid-cols-2 lg:grid-cols-4" appRevealItems revealEffect="none">
              @for (stat of data().stats; track $index) {
                <div
                  class="group relative after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-primary after:transition-transform after:duration-(--lp-motion-hover-duration) after:ease-out hover:after:scale-x-100 flex flex-col gap-2 border-line py-4 max-lg:px-2 max-lg:nth-[odd]:border-r max-lg:nth-[n+3]:border-t lg:items-center lg:border-l lg:py-5 lg:first:border-l-0"
                >
                  <dt class="text-label-nav order-2 text-muted lg:text-center">{{ stat.label }}</dt>
                  <dd class="order-1 flex items-center gap-4">
                    <span class="lp-reveal-rise group-hover:text-primary font-heading text-[40px] leading-12 font-bold text-ink lg:text-[56px] lg:leading-16">{{ stat.value }}</span>
                    <span class="hidden lg:block"><app-image class="size-11" [src]="stat.icon.url" [alt]="stat.icon.alt" fit="contain" placeholderClass="bg-transparent" [showPlaceholderIcon]="false" /></span>
                  </dd>
                </div>
              }
            </dl>
          }
          @case ('v2') {
            <dl class="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6" appRevealItems revealEffect="none">
              @for (stat of data().stats; track $index) {
                <div class="group relative after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-primary after:transition-transform after:duration-(--lp-motion-hover-duration) after:ease-out hover:after:scale-x-100 flex flex-col items-center gap-4 border border-line bg-surface px-4 pt-8 pb-6 text-center lg:h-[280px] lg:gap-6 lg:px-5 lg:pt-10 lg:pb-8">
                  <dt class="text-label-nav order-3 text-muted">{{ stat.label }}</dt>
                  <dd class="lp-reveal-rise group-hover:text-primary order-1 font-heading text-[40px] leading-12 font-bold text-ink lg:text-[56px] lg:leading-16">{{ stat.value }}</dd>
                  <dd class="order-2">
                    <app-image class="size-9 lg:size-11" [src]="stat.icon.url" [alt]="stat.icon.alt" fit="contain" placeholderClass="bg-transparent" [showPlaceholderIcon]="false" />
                  </dd>
                </div>
              }
            </dl>
          }
          @case ('v3') {
            <dl class="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6" appRevealItems revealEffect="none">
              @for (stat of data().stats; track $index) {
                <div class="group relative after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-primary after:transition-transform after:duration-(--lp-motion-hover-duration) after:ease-out hover:after:scale-x-100 flex flex-col items-start gap-3.5 border border-line bg-surface p-5 lg:h-[214px] lg:p-7">
                  <dt class="text-label-nav order-3 text-muted">{{ stat.label }}</dt>
                  <dd class="order-1">
                    <app-image class="size-8 lg:size-10" [src]="stat.icon.url" [alt]="stat.icon.alt" fit="contain" placeholderClass="bg-transparent" [showPlaceholderIcon]="false" />
                  </dd>
                  <dd class="lp-reveal-rise group-hover:text-primary order-2 font-heading text-[32px] leading-10 font-bold text-ink uppercase lg:text-[40px] lg:leading-12">{{ stat.value }}</dd>
                </div>
              }
            </dl>
          }
        }
      </div>
    </section>
  `,
})
export class StatsSection {
  readonly data = input.required<StatsData>();
  readonly layout = input.required<SectionLayout<'stats'>>();
  readonly anchorId = input.required<string>();
}
