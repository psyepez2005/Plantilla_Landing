import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { ImageAsset, ServicesSeeAll } from '../../../../core/models/landing-config.model';
import { SERVICES_VIEW_HASH } from '../../../../core/services/view.service';
import { AppImage } from '../../../../shared/ui/app-image/app-image';
import { Icon } from '../../../../shared/ui/icon/icon';

/** Cuántas fotos de servicios forman el mosaico. */
const MOSAIC_SIZE = 4;

/**
 * Tarjeta "Ver más" de Servicios: un mosaico con las fotos de los servicios, un velo y un botón redondo.
 * Lleva a la vista con todos los servicios.
 * Al pasar el mouse el velo se vuelve rojo, el mosaico se acerca y el "+" cambia por una flecha.
 * card: estilo de las tarjetas de la v1. bento: estilo de las tarjetas grises de la v2.
 */
@Component({
  selector: 'app-services-see-all-card',
  imports: [AppImage, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block h-full' },
  template: `
    @let isBento = variant() === 'bento';
    <a
      class="group flex h-full flex-col"
      [class]="isBento ? 'overflow-hidden rounded-lg bg-surface-alt' : ''"
      [href]="href"
    >
      <span class="relative block w-full shrink-0 overflow-hidden" [class]="imageClass() + (isBento ? ' rounded-t-md' : ' rounded-md')">
        <span
          class="grid size-full grid-cols-2 grid-rows-2 gap-0.5 transition-transform duration-(--lp-motion-hover-duration) ease-out group-hover:scale-110"
          aria-hidden="true"
        >
          @for (image of mosaic(); track $index) {
            <app-image class="size-full" [src]="image.url" alt="" />
          }
        </span>
        <span class="absolute inset-0 bg-ink/60" aria-hidden="true"></span>
        <span
          class="absolute inset-0 bg-primary/80 opacity-0 transition-opacity duration-(--lp-motion-hover-duration) ease-out group-hover:opacity-100"
          aria-hidden="true"
        ></span>
        <span
          class="absolute top-1/2 left-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-surface text-primary md:size-16"
          aria-hidden="true"
        >
          <app-icon
            name="plus"
            [size]="26"
            class="absolute transition-[opacity,rotate] duration-(--lp-motion-hover-duration) ease-out group-hover:rotate-90 group-hover:opacity-0"
          />
          <app-icon
            name="arrow-up-right"
            [size]="26"
            class="absolute -rotate-45 opacity-0 transition-[opacity,rotate] duration-(--lp-motion-hover-duration) ease-out group-hover:rotate-0 group-hover:opacity-100"
          />
        </span>
      </span>

      @if (isBento) {
        <span class="flex flex-1 flex-col justify-center gap-1 p-5">
          <span class="flex items-center gap-2.5">
            <span class="h-[18px] w-[3px] shrink-0 rounded-full bg-accent" aria-hidden="true"></span>
            <span
              class="font-accent text-[17px] leading-[22px] font-extrabold text-heading uppercase transition-colors duration-(--lp-motion-hover-duration) ease-out group-hover:text-primary md:text-lg"
            >
              {{ seeAll().title }}
            </span>
          </span>
          <span class="text-base leading-[26px] text-ink">{{ seeAll().description }}</span>
        </span>
      } @else {
        <span class="flex flex-col gap-1 py-4 text-ink">
          <span
            class="text-base leading-[26px] font-semibold uppercase transition-colors duration-(--lp-motion-hover-duration) ease-out group-hover:text-primary md:text-lg"
          >
            {{ seeAll().title }}
          </span>
          <span class="text-base leading-[26px]">{{ seeAll().description }}</span>
        </span>
      }
    </a>
  `,
})
export class ServicesSeeAllCard {
  readonly seeAll = input.required<ServicesSeeAll>();
  /** Fotos de los servicios. Se usan las primeras para el mosaico. */
  readonly images = input.required<ImageAsset[]>();
  readonly variant = input<'card' | 'bento'>('card');
  /** Alto del mosaico, con clases de Tailwind. */
  readonly imageClass = input<string>('h-[200px]');

  protected readonly href = SERVICES_VIEW_HASH;
  protected readonly mosaic = computed(() => this.images().slice(0, MOSAIC_SIZE));
}
