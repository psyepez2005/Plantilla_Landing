import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { ServiceItem } from '../../../../core/models/landing-config.model';
import { AppImage } from '../../../../shared/ui/app-image/app-image';

/** Tarjeta gris de la variante v2 de Servicios, con una barra de color junto al título. */
@Component({
  selector: 'app-service-bento-card',
  imports: [AppImage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block h-full' },
  template: `
    <article class="group flex h-full flex-col overflow-hidden rounded-lg bg-surface-alt">
      <app-image class="lp-hover-zoom w-full shrink-0 rounded-t-md [--lp-hover-zoom:1.06]" [class]="imageClass()" [src]="item().image.url" [alt]="item().image.alt" />
      <div class="flex flex-1 flex-col justify-center gap-1" [class]="bodyClass()">
        <h3 class="flex items-center gap-2.5">
          <span class="h-[18px] w-[3px] shrink-0 rounded-full bg-accent" aria-hidden="true"></span>
          <span
            class="font-accent text-[17px] leading-[22px] font-extrabold text-heading uppercase transition-colors duration-(--lp-motion-hover-duration) ease-out group-hover:text-primary md:text-lg"
          >
            {{ item().title }}
          </span>
        </h3>
        <p class="text-base leading-[26px] text-ink lg:line-clamp-3">{{ item().description }}</p>
      </div>
    </article>
  `,
})
export class ServiceBentoCard {
  readonly item = input.required<ServiceItem>();
  /** Alto de la imagen, con clases de Tailwind. */
  readonly imageClass = input<string>('h-[200px]');
  /** Espacio interior del texto, con clases de Tailwind. */
  readonly bodyClass = input<string>('p-5');
}
