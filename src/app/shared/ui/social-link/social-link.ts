import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { SocialLink as SocialLinkData } from '../../../core/models/landing-config.model';
import { AppImage } from '../app-image/app-image';

/** Componente `Red social` de Figma: círculo de 44px con borde y el ícono de la red. */
@Component({
  selector: 'app-social-link',
  imports: [AppImage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'contents' },
  template: `
    <a
      class="flex size-11 items-center justify-center rounded-full border border-on-dark/35 transition-colors hover:bg-on-dark/10"
      [href]="link().url"
      target="_blank"
      rel="noopener noreferrer"
      [attr.aria-label]="link().network"
    >
      <app-image
        class="size-5"
        [src]="link().iconUrl"
        alt=""
        fit="contain"
        placeholderClass="bg-transparent"
        [showPlaceholderIcon]="false"
      />
    </a>
  `,
})
export class SocialLink {
  readonly link = input.required<SocialLinkData>();
}
