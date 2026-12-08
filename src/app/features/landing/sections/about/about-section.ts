import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { AboutData, SectionLayout, TextBlock } from '../../../../core/models/landing-config.model';
import { SectionTitle } from '../../../../shared/ui/section-title/section-title';
import { TextBlockCard } from './text-block-card';

/**
 * Sobre nosotros (bloques de texto).
 * v1: encabezado centrado + tarjetas lado a lado.
 * v2: editorial asimétrico (encabezado a la izquierda, tarjetas apiladas a la derecha).
 * v3: tres columnas (la descripción pasa a ser la primera tarjeta).
 * v4: asimétrico invertido (tarjetas a la izquierda, encabezado a la derecha).
 */
@Component({
  selector: 'app-about-section',
  imports: [SectionTitle, TextBlockCard],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  template: `
    @let titleId = anchorId() + '-title';
    <section [id]="anchorId()" class="bg-surface py-14 md:py-20" [attr.aria-labelledby]="titleId">
      <div class="container-lp">
        @switch (layout()) {
          @case ('v1') {
            <div class="flex flex-col gap-8 md:gap-12">
              <div class="flex flex-col gap-4 md:items-center md:gap-6 md:text-center">
                <app-section-title [eyebrow]="data().eyebrow" [title]="data().title" [headingId]="titleId" align="center-md" />
                <p class="text-base leading-[26px] text-body md:max-w-[700px]">{{ data().description }}</p>
              </div>
              <ul class="grid gap-6 md:grid-cols-2 md:gap-12">
                @for (block of data().textBlocks; track $index) {
                  <li><app-text-block-card [block]="block" /></li>
                }
              </ul>
            </div>
          }
          @case ('v2') {
            <div class="flex flex-col gap-8 md:flex-row md:items-center md:gap-12">
              <div class="flex flex-1 flex-col gap-4 md:gap-6">
                <app-section-title [eyebrow]="data().eyebrow" [title]="data().title" [headingId]="titleId" />
                <p class="text-base leading-[26px] text-body">{{ data().description }}</p>
              </div>
              <ul class="flex flex-1 flex-col gap-6 md:gap-12">
                @for (block of data().textBlocks; track $index) {
                  <li><app-text-block-card [block]="block" /></li>
                }
              </ul>
            </div>
          }
          @case ('v3') {
            <div class="flex flex-col gap-8 md:gap-12">
              <app-section-title [eyebrow]="data().eyebrow" [title]="data().title" [headingId]="titleId" />
              <ul class="grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-12">
                @for (block of threeColumns(); track $index) {
                  <li><app-text-block-card [block]="block" /></li>
                }
              </ul>
            </div>
          }
          @case ('v4') {
            <div class="flex flex-col-reverse gap-8 md:flex-row md:items-center md:gap-12">
              <ul class="flex flex-1 flex-col gap-6 md:gap-12">
                @for (block of data().textBlocks; track $index) {
                  <li><app-text-block-card [block]="block" /></li>
                }
              </ul>
              <div class="flex flex-1 flex-col gap-4 md:gap-6">
                <app-section-title [eyebrow]="data().eyebrow" [title]="data().title" [headingId]="titleId" />
                <p class="text-base leading-[26px] text-body">{{ data().description }}</p>
              </div>
            </div>
          }
        }
      </div>
    </section>
  `,
})
export class AboutSection {
  readonly data = input.required<AboutData>();
  readonly layout = input.required<SectionLayout<'about'>>();
  readonly anchorId = input.required<string>();

  /** En v3 la descripción se muestra como una tarjeta más, antes de los bloques. */
  protected readonly threeColumns = computed<TextBlock[]>(() => [
    { title: this.data().descriptionLabel, text: this.data().description },
    ...this.data().textBlocks,
  ]);
}
