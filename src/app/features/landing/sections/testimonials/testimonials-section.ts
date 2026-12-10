import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { SectionLayout, Testimonial, TestimonialsData, UiLabels } from '../../../../core/models/landing-config.model';
import { AppImage } from '../../../../shared/ui/app-image/app-image';
import { CarouselController } from '../../../../shared/ui/carousel/carousel-controller';
import { Icon } from '../../../../shared/ui/icon/icon';
import { Reveal, ReplayAnimation } from '../../../../shared/ui/reveal/reveal';
import { SectionTitle } from '../../../../shared/ui/section-title/section-title';

/**
 * Testimonios que van cambiando, con puntos para elegir cuál ver.
 * v1: un testimonio grande y centrado.
 * v2: dos testimonios lado a lado en pantallas medianas o más grandes.
 */
@Component({
  selector: 'app-testimonials-section',
  imports: [AppImage, Icon, NgTemplateOutlet, Reveal, ReplayAnimation, SectionTitle],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './testimonials-section.html',
  host: { class: 'block' },
})
export class TestimonialsSection {
  readonly data = input.required<TestimonialsData>();
  readonly layout = input.required<SectionLayout<'testimonials'>>();
  readonly anchorId = input.required<string>();
  readonly ui = input.required<UiLabels>();

  protected readonly carousel = new CarouselController(
    () => this.data().items.length,
    () => this.data().autoplayMs,
  );

  protected readonly current = computed(() => this.data().items[this.carousel.index()]);
  /** Espera entre los dos testimonios de la variante v2. */
  protected readonly staggerMs = 120;

  /** En v2 se ven el testimonio actual y el siguiente. En celular solo el actual. */
  protected readonly pair = computed<Testimonial[]>(() => {
    const items = this.data().items;
    const index = this.carousel.index();
    if (items.length < 2) {
      return items;
    }
    return [items[index], items[(index + 1) % items.length]];
  });

  protected byline(item: Testimonial): string {
    return [item.role, item.company].filter(Boolean).join(' - ');
  }
}
