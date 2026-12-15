import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { CtaData, LinkButton, SectionLayout } from '../../../../core/models/landing-config.model';
import { AppButton, AppButtonVariant } from '../../../../shared/ui/app-button/app-button';
import { AppImage } from '../../../../shared/ui/app-image/app-image';
import { Reveal, RevealItems } from '../../../../shared/ui/reveal/reveal';

/**
 * Llamado a la acción.
 * v1: banner grande de color oscuro con el texto centrado.
 * v2: banner pequeño, una tarjeta oscura con el botón a la derecha.
 */
@Component({
  selector: 'app-cta-section',
  imports: [AppButton, AppImage, Reveal, RevealItems],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  template: `
    @let titleId = anchorId() + '-title';
    @let bg = data().background;
    @switch (layout()) {
      @case ('v1') {
        <section
          [id]="anchorId()"
          class="lp-shine relative overflow-hidden bg-primary-dark px-5 py-14 [--lp-shine-color:color-mix(in_srgb,var(--lp-color-on-dark)_14%,transparent)] md:py-[120px]"
          [attr.aria-labelledby]="titleId"
        >
          @if (bg?.url) {
            <app-image class="absolute inset-0 opacity-25" [src]="bg?.url" [alt]="bg?.alt ?? ''" />
          }
          <div class="relative mx-auto flex max-w-[1200px] flex-col items-center gap-6 text-center md:gap-8" appRevealItems>
            <h2 [id]="titleId" class="font-heading text-[28px] leading-9 font-bold text-on-dark md:text-[40px] md:leading-12">
              {{ data().title }}
            </h2>
            <p class="max-w-[720px] text-base leading-[26px] text-on-dark/92 md:text-lg md:leading-[30px]">
              {{ data().subtitle }}
            </p>
            @if (data().buttons.length) {
              <div class="flex w-full flex-col justify-center gap-4 sm:w-auto sm:flex-row">
                @for (button of data().buttons; track $index) {
                  <app-button [label]="button.label" [href]="button.url" [variant]="variant(button)" />
                }
              </div>
            }
          </div>
        </section>
      }
      @case ('v2') {
        <section [id]="anchorId()" class="overflow-x-clip bg-surface-alt py-10 md:py-20" [attr.aria-labelledby]="titleId">
          <div class="container-lp">
            <div
              appReveal
              class="lp-reveal-drop lp-shine relative flex flex-col items-start gap-6 overflow-hidden rounded-xl bg-surface-dark px-6 py-10 md:flex-row md:items-center md:gap-8 md:px-16 md:py-12"
            >
              @if (bg?.url) {
                <app-image class="absolute inset-0 opacity-25" [src]="bg?.url" [alt]="bg?.alt ?? ''" />
              }
              <div class="relative flex flex-1 flex-col gap-3">
                <h2 [id]="titleId" class="font-heading text-2xl leading-8 font-bold text-on-dark md:text-[32px] md:leading-12">
                  {{ data().title }}
                </h2>
                <p class="text-base leading-[26px] font-medium text-on-dark/92 md:leading-[30px]">{{ data().subtitle }}</p>
              </div>
              @if (data().buttons.length) {
                <div class="relative flex w-full flex-col gap-4 sm:w-auto">
                  @for (button of data().buttons; track $index) {
                    <app-button [label]="button.label" [href]="button.url" [variant]="variant(button)" radius="md" />
                  }
                </div>
              }
            </div>
          </div>
        </section>
      }
    }
  `,
})
export class CtaSection {
  readonly data = input.required<CtaData>();
  readonly layout = input.required<SectionLayout<'cta'>>();
  readonly anchorId = input.required<string>();

  /** En el banner grande el botón principal va con borde claro y en el pequeño va relleno, como en el diseño. */
  protected variant(button: LinkButton): AppButtonVariant {
    if (this.layout() === 'v1') {
      return 'outline-light';
    }
    return button.style === 'primary' ? 'primary' : 'outline-light';
  }
}
