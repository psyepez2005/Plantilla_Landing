import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { HeroData, LinkButton, SectionLayout, UiLabels } from '../../../../core/models/landing-config.model';
import { AppButton, AppButtonVariant } from '../../../../shared/ui/app-button/app-button';
import { AppImage } from '../../../../shared/ui/app-image/app-image';
import { CarouselController } from '../../../../shared/ui/carousel/carousel-controller';
import { Icon } from '../../../../shared/ui/icon/icon';

/**
 * Hero con carrusel real.
 * v1: banner completo (foto a pantalla completa, texto a la izquierda).
 * v2: banner con texto abajo (foto arriba, texto sobre fondo claro).
 */
@Component({
  selector: 'app-hero-section',
  imports: [AppButton, AppImage, Icon],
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
