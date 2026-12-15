import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { FooterConfig } from '../../../../core/models/landing-config.model';
import { AppImage } from '../../../../shared/ui/app-image/app-image';
import { ContactItem } from '../../../../shared/ui/contact-item/contact-item';
import { SocialLink } from '../../../../shared/ui/social-link/social-link';

/** Pie de página: logo y descripción a la izquierda; redes y datos de contacto ocupan el resto del ancho. */
@Component({
  selector: 'app-footer',
  imports: [AppImage, ContactItem, SocialLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  template: `
    <footer class="bg-surface-dark text-on-dark">
      <div class="container-lp grid gap-8 pb-8 pt-8 md:pb-16 md:pt-20 lg:grid-cols-[360px_minmax(0,1fr)] lg:gap-20">
        <div class="flex flex-col gap-3.5 md:gap-6">
          <app-image
            class="h-[42px] w-[240px] md:h-[52px] md:w-[299px]"
            [src]="footer().brand.logo.url"
            [alt]="footer().brand.logo.alt"
            fit="contain"
            placeholderClass="bg-transparent text-secondary"
          />
          <p class="text-sm leading-[22px] text-on-dark/65 md:text-base md:leading-[26px]">
            {{ footer().description }}
          </p>
        </div>

        <div class="flex flex-col gap-3.5 md:gap-6">
          <div class="flex flex-wrap items-center gap-3">
            <p class="text-base leading-[26px]">{{ footer().socialsLabel }}</p>
            <ul class="flex flex-wrap gap-3">
              @for (social of footer().socials; track social.url) {
                <li><app-social-link [link]="social" /></li>
              }
            </ul>
          </div>
          <ul class="flex flex-col gap-4 md:flex-row md:flex-wrap md:justify-between md:gap-x-10 md:gap-y-6">
            @for (item of footer().contactItems; track $index) {
              <li><app-contact-item [item]="item" tone="dark" /></li>
            }
          </ul>
        </div>
      </div>

      <div class="bg-ink">
        <div
          class="container-lp flex flex-col gap-1 py-4 text-sm leading-[22px] text-on-dark/55 md:py-6 lg:flex-row lg:items-center lg:justify-between"
        >
          <p>{{ footer().copyright }}</p>
          <ul class="flex flex-wrap items-center">
            @for (link of footer().legalLinks; track link.label; let last = $last) {
              <li class="flex items-center">
                <a class="hover:text-on-dark" [href]="link.url">{{ link.label }}</a>
                @if (!last) {
                  <span class="px-2" aria-hidden="true">·</span>
                }
              </li>
            }
          </ul>
        </div>
      </div>
    </footer>
  `,
})
export class Footer {
  readonly footer = input.required<FooterConfig>();
}
