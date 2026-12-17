import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { FooterConfig } from '../../../../core/models/landing-config.model';
import { AppImage } from '../../../../shared/ui/app-image/app-image';
import { ContactItem } from '../../../../shared/ui/contact-item/contact-item';
import { SocialLink } from '../../../../shared/ui/social-link/social-link';

/** Pie de página: logo y descripción a la izquierda, datos de contacto en una lista al centro y redes con su usuario a la derecha. */
@Component({
  selector: 'app-footer',
  imports: [AppImage, ContactItem, SocialLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  template: `
    <footer class="bg-surface-dark text-on-dark">
      <div
        class="container-lp grid gap-8 pb-8 pt-8 md:grid-cols-2 md:gap-x-12 md:gap-y-10 md:pb-16 md:pt-20 xl:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] xl:gap-16"
      >
        <div class="flex flex-col gap-3.5 md:col-span-2 md:gap-6 xl:col-span-1">
          <app-image
            class="h-[42px] w-[240px] md:h-[52px] md:w-[299px]"
            [src]="footer().brand.logo.url"
            [alt]="footer().brand.logo.alt"
            fit="contain"
            placeholderClass="bg-transparent text-secondary"
          />
          <p class="max-w-[420px] text-sm leading-[22px] text-on-dark/65 md:max-w-[560px] md:text-base md:leading-[26px] xl:max-w-[400px]">
            {{ footer().description }}
          </p>
        </div>

        <div class="flex flex-col gap-4">
          <p class="text-base leading-[26px] font-semibold">{{ footer().contactLabel }}</p>
          <ul class="flex flex-col gap-4">
            @for (item of footer().contactItems; track $index) {
              <li><app-contact-item [item]="item" tone="dark" /></li>
            }
          </ul>
        </div>

        <div class="flex flex-col gap-4 md:justify-self-end">
          <p class="text-base leading-[26px] font-semibold">{{ footer().socialsLabel }}</p>
          <ul class="grid grid-cols-[repeat(2,max-content)] gap-x-5 gap-y-3">
            @for (social of footer().socials; track social.url) {
              <li><app-social-link [link]="social" [showHandle]="true" /></li>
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
