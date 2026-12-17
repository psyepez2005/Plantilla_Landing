import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { SocialLink as SocialLinkData } from '../../../core/models/landing-config.model';
import { AppImage } from '../app-image/app-image';

/** Enlace a una red social: círculo con borde y el ícono de la red. Puede mostrar la dirección al lado. */
@Component({
  selector: 'app-social-link',
  imports: [AppImage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'contents' },
  template: `
    <a
      class="group inline-flex max-w-full items-center gap-3"
      [href]="link().url"
      target="_blank"
      rel="noopener noreferrer"
      [attr.aria-label]="showUrl() ? null : link().network"
    >
      <span
        class="flex size-11 shrink-0 items-center justify-center rounded-full border border-on-dark/35 transition-colors duration-(--lp-motion-hover-duration) ease-out group-hover:bg-on-dark/10"
      >
        <app-image
          class="size-5"
          [src]="link().iconUrl"
          [alt]="showUrl() ? link().network : ''"
          fit="contain"
          placeholderClass="bg-transparent"
          [showPlaceholderIcon]="false"
        />
      </span>
      @if (showUrl()) {
        <span class="min-w-0 text-sm leading-[22px] [overflow-wrap:anywhere] underline-offset-4 group-hover:underline">
          {{ link().url }}
        </span>
      }
    </a>
  `,
})
export class SocialLink {
  readonly link = input.required<SocialLinkData>();
  /** Muestra la dirección completa de la red al lado del ícono. */
  readonly showUrl = input(false);
}
