import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterRenderEffect,
  computed,
  inject,
  input,
  signal,
  untracked,
} from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { CompanyConfig, NavItem, UiLabels } from '../../../../core/models/landing-config.model';
import { AppImage } from '../../../../shared/ui/app-image/app-image';
import { Icon } from '../../../../shared/ui/icon/icon';

/**
 * Menú superior: tarjeta blanca sobre la portada. El logo y los enlaces vienen de la configuración.
 * Lleva a cada sección, resalta la que se está viendo y se abre con un botón.
 */
@Component({
  selector: 'app-navbar',
  imports: [AppImage, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'pointer-events-none absolute inset-x-0 top-3 z-50 md:top-7',
    '(document:keydown.escape)': 'closeMenu(true)',
  },
  template: `
    <div class="container-lp">
      <header
        class="pointer-events-auto relative flex h-16 items-center gap-6 rounded-[12px] bg-surface px-4 shadow-[0_8px_24px_rgba(0,0,0,0.12)] md:px-8 lg:h-20 xl:gap-10"
      >
        <a [href]="'#' + (items()[0]?.target ?? '')" class="flex min-w-[150px] flex-1 items-center lg:min-w-[199px]">
          <app-image
            class="h-[26px] w-[150px] lg:h-[35px] lg:w-[199px]"
            [src]="company().logo.url"
            [alt]="company().logo.alt"
            fit="contain"
            placeholderClass="bg-transparent text-secondary"
            [eager]="true"
          />
        </a>

        <nav class="hidden h-full lg:block" [attr.aria-label]="ui().mainNavigation">
          <ul class="flex h-full items-stretch">
            @for (item of items(); track item.target) {
              <li>
                <a
                  class="text-label-nav flex h-full items-center px-3 transition-colors xl:px-4"
                  [class]="item.target === current() ? 'bg-primary text-on-dark' : 'text-ink hover:text-primary'"
                  [href]="'#' + item.target"
                  [attr.aria-current]="item.target === current() ? 'location' : null"
                >
                  {{ item.label }}
                </a>
              </li>
            }
          </ul>
        </nav>

        <div class="flex flex-1 justify-end">
          <button
            type="button"
            class="flex size-10 items-center justify-center rounded-sm text-ink hover:text-primary"
            [attr.aria-label]="open() ? ui().closeMenu : ui().openMenu"
            [attr.aria-expanded]="open()"
            aria-controls="lp-menu"
            (click)="open.set(!open())"
          >
            <app-icon [name]="open() ? 'close' : 'menu'" />
          </button>
        </div>

        @if (open()) {
          <nav
            id="lp-menu"
            class="absolute inset-x-0 top-full mt-2 overflow-hidden rounded-[12px] bg-surface shadow-[0_8px_24px_rgba(0,0,0,0.12)] lg:left-auto lg:w-72"
            [attr.aria-label]="ui().mainNavigation"
          >
            <ul class="flex flex-col py-2">
              @for (item of items(); track item.target) {
                <li>
                  <a
                    class="text-label-nav block px-6 py-4 transition-colors"
                    [class]="item.target === current() ? 'bg-primary text-on-dark' : 'text-ink hover:bg-surface-alt'"
                    [href]="'#' + item.target"
                    [attr.aria-current]="item.target === current() ? 'location' : null"
                    (click)="closeMenu(false)"
                  >
                    {{ item.label }}
                  </a>
                </li>
              }
            </ul>
          </nav>
        }
      </header>
    </div>
  `,
})
export class Navbar {
  readonly company = input.required<CompanyConfig>();
  readonly items = input.required<NavItem[]>();
  readonly ui = input.required<UiLabels>();
  /** Enlace marcado fijo, para vistas sin secciones. Si no hay, se marca la sección que se está viendo. */
  readonly activeTarget = input<string | null>(null);

  protected readonly open = signal(false);
  protected readonly active = signal<string | null>(null);
  protected readonly current = computed(() => this.activeTarget() ?? this.active());

  private readonly document = inject(DOCUMENT);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private observer: IntersectionObserver | null = null;

  constructor() {
    // Resalta el enlace de la sección que está en el centro de la pantalla.
    afterRenderEffect(() => {
      const targets = this.items().map((item) => item.target);
      this.observer?.disconnect();
      if (this.activeTarget()) {
        return;
      }
      if (!untracked(this.active) && targets.length) {
        this.active.set(targets[0]);
      }
      this.observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              this.active.set(entry.target.id);
            }
          }
        },
        { rootMargin: '-45% 0px -50% 0px' },
      );
      for (const id of targets) {
        const section = this.document.getElementById(id);
        if (section) {
          this.observer.observe(section);
        }
      }
    });

    inject(DestroyRef).onDestroy(() => this.observer?.disconnect());
  }

  protected closeMenu(restoreFocus: boolean): void {
    if (this.open()) {
      this.open.set(false);
      if (restoreFocus) {
        this.host.nativeElement.querySelector<HTMLButtonElement>('button[aria-controls="lp-menu"]')?.focus();
      }
    }
  }
}
