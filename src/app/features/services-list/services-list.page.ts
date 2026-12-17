import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { LandingConfig, ServicesSeeAll } from '../../core/models/landing-config.model';
import { AppImage } from '../../shared/ui/app-image/app-image';
import { Icon } from '../../shared/ui/icon/icon';
import { Reveal, RevealItems } from '../../shared/ui/reveal/reveal';
import { Footer } from '../landing/layout/footer/footer';
import { Navbar } from '../landing/layout/navbar/navbar';

/**
 * Vista con todos los servicios, a la que se llega desde "Ver más" de la sección Servicios.
 * Usa el mismo menú y pie de página que la landing. En el menú queda marcado Servicios.
 * Cada servicio es una fila con foto y texto; al pasar el mouse se marca y los demás se apagan un poco.
 */
@Component({
  selector: 'app-services-list-page',
  imports: [AppImage, Footer, Icon, Navbar, Reveal, RevealItems],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @let c = config();
    @let services = c.sections.services;
    <div class="relative h-[88px] bg-surface-alt md:h-[136px]">
      <app-navbar [company]="c.company" [items]="c.header.navItems" [ui]="c.ui" [activeTarget]="services.anchorId" />
    </div>

    <main>
      <section class="bg-surface pt-10 pb-14 md:pt-20 md:pb-24" [attr.aria-labelledby]="titleId">
        <div class="container-lp flex flex-col gap-8 md:gap-12">
          <div class="flex flex-col gap-4 md:gap-6" appReveal>
            <a
              class="group inline-flex w-fit items-center gap-1.5 font-label text-sm leading-5 font-semibold text-primary transition-colors duration-(--lp-motion-hover-duration) ease-out hover:text-primary-dark"
              [href]="'#' + backTarget()"
            >
              <app-icon
                name="arrow-left"
                [size]="12"
                class="transition-[translate] duration-(--lp-motion-hover-duration) ease-out group-hover:-translate-x-1"
              />
              {{ seeAll().backLabel }}
            </a>
            <h1 class="lp-reveal-up font-heading text-[28px] leading-9 font-bold text-ink md:text-4xl md:leading-11" [id]="titleId">
              {{ seeAll().pageTitle }}
            </h1>
          </div>

          <ul class="lp-dim-group flex flex-col gap-4 md:gap-6" appRevealItems="1">
            @for (item of services.data.items; track $index) {
              <li>
                <article
                  class="lp-dim-item group flex flex-col gap-5 rounded-lg border border-line bg-surface p-4 hover:border-secondary/50 md:flex-row md:items-center md:gap-10 md:p-6"
                >
                  <app-image
                    class="lp-hover-zoom h-[200px] w-full shrink-0 rounded-[12px] [--lp-hover-zoom:1.06] md:w-[280px] lg:w-[320px]"
                    [src]="item.image.url"
                    [alt]="item.image.alt"
                  />
                  <div class="flex flex-1 flex-col gap-3">
                    <h2
                      class="text-xl leading-8 font-bold text-ink transition-colors duration-(--lp-motion-hover-duration) ease-out group-hover:text-primary md:text-2xl"
                    >
                      {{ item.title }}
                    </h2>
                    <p class="text-base leading-[26px] text-body">{{ item.description }}</p>
                  </div>
                </article>
              </li>
            }
          </ul>
        </div>
      </section>
    </main>

    <app-footer [footer]="c.footer" />
  `,
})
export class ServicesListPage {
  readonly config = input.required<LandingConfig>();
  /** Textos de esta vista. Solo se abre si la sección Servicios los trae. */
  readonly seeAll = input.required<ServicesSeeAll>();

  protected readonly titleId = 'servicios-listado-title';
  /** "Volver al inicio" lleva a la primera sección del menú, igual que el logo. */
  protected readonly backTarget = computed(() => this.config().header.navItems[0]?.target ?? '');
}
