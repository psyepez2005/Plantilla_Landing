import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import { ContactData, SectionLayout, UiLabels } from '../../../../core/models/landing-config.model';
import { ContactItem } from '../../../../shared/ui/contact-item/contact-item';
import { Reveal, RevealItems } from '../../../../shared/ui/reveal/reveal';
import { SectionTitle } from '../../../../shared/ui/section-title/section-title';
import { ContactMap } from './contact-map';

/**
 * Contacto. Tiene una sola variante: datos a la izquierda y mapa a la derecha.
 * Los datos que apuntan a una sucursal son botones: al hacer clic, el mapa la marca.
 */
@Component({
  selector: 'app-contact-section',
  imports: [ContactItem, ContactMap, Reveal, RevealItems, SectionTitle],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  template: `
    @let titleId = anchorId() + '-title';
    <section [id]="anchorId()" class="bg-surface py-14 md:py-24" [attr.aria-labelledby]="titleId">
      <div class="container-lp">
        @switch (layout()) {
          @case ('v1') {
            <div class="flex flex-col gap-8 lg:flex-row lg:gap-12">
              <div class="flex flex-col gap-7 lg:w-[540px] lg:shrink-0">
                <app-section-title appReveal [eyebrow]="data().eyebrow" [title]="data().title" [headingId]="titleId" class="lg:pb-4" />
                <address class="not-italic">
                  <ul class="flex flex-col gap-2 md:gap-3" appRevealItems="1">
                    @for (item of data().items; track $index) {
                      <li>
                        @if (item.locationId; as locationId) {
                          @let isActive = locationId === activeLocationId();
                          <button
                            type="button"
                            class="-mx-3 block w-[calc(100%+1.5rem)] rounded-lg px-3 py-2.5 text-left transition-colors duration-(--lp-motion-hover-duration) ease-out hover:bg-surface-alt"
                            [class.bg-surface-alt]="isActive"
                            [attr.aria-pressed]="isActive"
                            (click)="selectedLocation.set(locationId)"
                          >
                            <app-contact-item [item]="item" />
                          </button>
                        } @else {
                          <app-contact-item class="py-2.5" [item]="item" />
                        }
                      </li>
                    }
                  </ul>
                </address>
              </div>
              <app-contact-map
                appReveal="1"
                class="h-[300px] md:h-[400px] lg:h-auto lg:min-h-[420px] lg:flex-1"
                [map]="data().map"
                [ui]="ui()"
                [activeId]="activeLocationId()"
                (locationChange)="selectedLocation.set($event)"
              />
            </div>
          }
        }
      </div>
    </section>
  `,
})
export class ContactSection {
  readonly data = input.required<ContactData>();
  readonly layout = input.required<SectionLayout<'contact'>>();
  readonly anchorId = input.required<string>();
  readonly ui = input.required<UiLabels>();

  /** Sucursal elegida por el usuario. Mientras no elija, se marca la primera. */
  protected readonly selectedLocation = signal<string | null>(null);
  protected readonly activeLocationId = computed(
    () => this.selectedLocation() ?? this.data().map.locations[0]?.id ?? null,
  );
}
