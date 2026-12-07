import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { SectionLayout, SuccessCasesData } from '../../../../core/models/landing-config.model';
import { AppImage } from '../../../../shared/ui/app-image/app-image';
import { CarouselController } from '../../../../shared/ui/carousel/carousel-controller';
import { SectionTitle } from '../../../../shared/ui/section-title/section-title';

/**
 * Casos de éxito.
 * v1: Bento asimétrico (tarjetas con imagen arriba).
 * v2: Editorial abierto (filas con número, descripción e imagen pequeña).
 * v3: Spotlight interactivo (lista numerada + imagen del caso activo).
 */
@Component({
  selector: 'app-success-cases-section',
  imports: [AppImage, SectionTitle],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './success-cases-section.html',
  host: { class: 'block' },
})
export class SuccessCasesSection {
  readonly data = input.required<SuccessCasesData>();
  readonly layout = input.required<SectionLayout<'successCases'>>();
  readonly anchorId = input.required<string>();

  protected readonly spotlight = new CarouselController(() => this.data().cases.length);
  protected readonly active = computed(() => this.data().cases[this.spotlight.index()]);

  protected number(index: number): string {
    return String(index + 1).padStart(2, '0');
  }
}
