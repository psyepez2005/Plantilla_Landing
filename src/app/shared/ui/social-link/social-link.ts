import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { SocialLink as SocialLinkData } from '../../../core/models/landing-config.model';
import { AppImage } from '../app-image/app-image';

/** Enlace a una red social: círculo con borde y el ícono de la red. Puede mostrar el usuario de la red al lado. */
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
      [attr.aria-label]="showHandle() ? null : link().network"
    >
      <span
        class="flex size-11 shrink-0 items-center justify-center rounded-full border border-on-dark/35 transition-colors duration-(--lp-motion-hover-duration) ease-out group-hover:bg-on-dark/10"
      >
        <app-image
          class="size-5"
          [src]="link().iconUrl"
          [alt]="showHandle() ? link().network : ''"
          fit="contain"
          placeholderClass="bg-transparent"
          [showPlaceholderIcon]="false"
        />
      </span>
      @if (showHandle()) {
        <span class="min-w-0 text-base leading-[26px] [overflow-wrap:anywhere] underline-offset-4 group-hover:underline">
          {{ link().handle ?? link().network }}
        </span>
      }
    </a>
  `,
})
export class SocialLink {
  readonly link = input.required<SocialLinkData>();
  /** Muestra el usuario de la red al lado del ícono, por ejemplo @puntopymes. */
  readonly showHandle = input(false);
}
