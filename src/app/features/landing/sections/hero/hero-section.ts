import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { HeroData, LinkButton, SectionLayout, UiLabels } from '../../../../core/models/landing-config.model';
import { AppButton, AppButtonVariant } from '../../../../shared/ui/app-button/app-button';
import { AppImage } from '../../../../shared/ui/app-image/app-image';
import { CarouselController } from '../../../../shared/ui/carousel/carousel-controller';
import { Icon } from '../../../../shared/ui/icon/icon';
import { Reveal, ReplayAnimation } from '../../../../shared/ui/reveal/reveal';

/**
 * Portada con imágenes que van cambiando.
 * v1: foto a pantalla completa con el texto a la izquierda.
 * v2: foto arriba y texto abajo sobre fondo claro.
 */
@Component({
  selector: 'app-hero-section',
  imports: [AppButton, AppImage, Icon, Reveal, ReplayAnimation],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './hero-section.html',
  host: { class: 'block' },
})
export class HeroSection {
  readonly data = input.required<HeroData>();
  readonly layout = input.required<SectionLayout<'hero'>>();
  readonly anchorId = input.required<string>();
  readonly ui = input.required<UiLabels>();

  protected readonly carousel = new CarouselController(
    () => this.data().slides.length,
    () => this.data().autoplayMs,
  );

  protected buttonVariant(button: LinkButton): AppButtonVariant {
    if (button.style === 'primary') {
      return 'primary';
    }
    return this.layout() === 'v1' ? 'outline-light' : 'outline-dark';
  }
}
