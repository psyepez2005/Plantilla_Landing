import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { SectionLayout, ServicesData, UiLabels } from '../../../../core/models/landing-config.model';
import { AppImage } from '../../../../shared/ui/app-image/app-image';
import { CarouselController } from '../../../../shared/ui/carousel/carousel-controller';
import { Icon } from '../../../../shared/ui/icon/icon';
import { SectionTitle } from '../../../../shared/ui/section-title/section-title';
import { ServiceBentoCard } from './service-bento-card';

/**
 * Servicios.
 * v1: Bento (2 tarjetas grandes + fila de 3).
 * v2: Tarjetas horizontales (bento asimétrico de tarjetas grises).
 * v3: Una card grande (servicio destacado con pestañas y flechas).
 */
@Component({
  selector: 'app-services-section',
  imports: [AppImage, Icon, SectionTitle, ServiceBentoCard],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './services-section.html',
  host: { class: 'block' },
})
export class ServicesSection {
  readonly data = input.required<ServicesData>();
  readonly layout = input.required<SectionLayout<'services'>>();
  readonly anchorId = input.required<string>();
  readonly ui = input.required<UiLabels>();

  protected readonly items = computed(() => this.data().items);
  protected readonly featured = computed(() => this.items().slice(0, 2));
  protected readonly rest = computed(() => this.items().slice(2));
  /** Ítems que no caben en el bento de 5 de la variante v2. */
  protected readonly overflow = computed(() => this.items().slice(5));

  protected readonly selector = new CarouselController(() => this.items().length);
  protected readonly selected = computed(() => this.items()[this.selector.index()]);

  protected onTabKeydown(event: KeyboardEvent): void {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      if (event.key === 'ArrowRight') {
        this.selector.next();
      } else {
        this.selector.previous();
      }
      const tablist = event.currentTarget as HTMLElement;
      tablist.querySelectorAll<HTMLButtonElement>('[role="tab"]')[this.selector.index()]?.focus();
    }
  }
}
