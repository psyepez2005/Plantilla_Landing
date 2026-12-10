import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { SectionLayout, ServicesData, UiLabels } from '../../../../core/models/landing-config.model';
import { AppImage } from '../../../../shared/ui/app-image/app-image';
import { CarouselController } from '../../../../shared/ui/carousel/carousel-controller';
import { Icon } from '../../../../shared/ui/icon/icon';
import { Reveal } from '../../../../shared/ui/reveal/reveal';
import { SectionTitle } from '../../../../shared/ui/section-title/section-title';
import { ServiceBentoCard } from './service-bento-card';

/**
 * Servicios.
 * v1: dos tarjetas grandes y una fila de tres.
 * v2: tarjetas grises horizontales de distintos tamaños.
 * v3: una tarjeta grande con un servicio a la vez, pestañas y flechas.
 */
@Component({
  selector: 'app-services-section',
  imports: [AppImage, Icon, Reveal, SectionTitle, ServiceBentoCard],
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
  /** Servicios que sobran después de los 5 que caben en la variante v2. */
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
