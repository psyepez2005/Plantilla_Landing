import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { ClientsData, SectionLayout } from '../../../../core/models/landing-config.model';
import { AppImage } from '../../../../shared/ui/app-image/app-image';
import { Reveal } from '../../../../shared/ui/reveal/reveal';
import { SectionTitle } from '../../../../shared/ui/section-title/section-title';

/**
 * Segundos que tarda cada logo en recorrer la marquesina.
 * En Figma la fila avanza unos 79 px por segundo; con 2 s por logo da unos 77 px por segundo en escritorio.
 */
const SECONDS_PER_LOGO = 2;

/**
 * Clientes. Tiene una sola variante: una fila de logos en gris que se mueve sin parar.
 * Las tres versiones que hay en Figma son momentos de ese movimiento.
 */
@Component({
  selector: 'app-clients-section',
  imports: [AppImage, Reveal, SectionTitle],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  template: `
    <section [id]="anchorId()" class="bg-surface-alt py-10 md:py-16" [attr.aria-labelledby]="anchorId() + '-title'">
      <div class="container-lp flex flex-col gap-6">
        <app-section-title appReveal mode="lined" [title]="data().title" [headingId]="anchorId() + '-title'" />

        @switch (layout()) {
          @case ('v1') {
            <div class="group lp-reveal-up overflow-hidden motion-reduce:overflow-x-auto" appReveal="1">
              <div
                class="flex w-max animate-[lp-marquee_linear_infinite] group-hover:[animation-play-state:paused] motion-reduce:animate-none"
                [style.animation-duration.s]="duration()"
              >
                @for (copy of copies; track copy) {
                  <ul
                    class="flex shrink-0 items-center gap-8 pr-8 md:gap-11 md:pr-11"
                    [attr.aria-hidden]="copy === 1 ? 'true' : null"
                    [class]="copy === 1 ? 'motion-reduce:hidden' : ''"
                  >
                    @for (company of data().companies; track company.name) {
                      <li class="shrink-0">
                        <app-image
                          class="h-14 w-20 grayscale md:h-20 md:w-[110px]"
                          [src]="company.logo.url"
                          [alt]="copy === 0 ? company.logo.alt : ''"
                          fit="contain"
                          placeholderClass="bg-transparent text-secondary"
                        />
                      </li>
                    }
                  </ul>
                }
              </div>
            </div>
          }
        }
      </div>
    </section>
  `,
})
export class ClientsSection {
  readonly data = input.required<ClientsData>();
  readonly layout = input.required<SectionLayout<'clients'>>();
  readonly anchorId = input.required<string>();

  /** La lista se repite dos veces para que el movimiento no se corte. */
  protected readonly copies = [0, 1] as const;
  protected readonly duration = computed(() => Math.max(this.data().companies.length, 1) * SECONDS_PER_LOGO);
}
