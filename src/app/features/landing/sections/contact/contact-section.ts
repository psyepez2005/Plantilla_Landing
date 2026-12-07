import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { ContactData, SectionLayout } from '../../../../core/models/landing-config.model';
import { ContactItem } from '../../../../shared/ui/contact-item/contact-item';
import { SectionTitle } from '../../../../shared/ui/section-title/section-title';
import { ContactMap } from './contact-map';

/** Contacto. Única variante (v1): datos de contacto a la izquierda y mapa a la derecha. */
@Component({
  selector: 'app-contact-section',
  imports: [ContactItem, ContactMap, SectionTitle],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  template: `
    @let titleId = anchorId() + '-title';
    <section [id]="anchorId()" class="bg-surface py-14 md:py-24" [attr.aria-labelledby]="titleId">
      <div class="container-lp">
        @switch (layout()) {
          @case ('v1') {
            <div class="flex flex-col gap-8 lg:flex-row lg:gap-7">
              <div class="flex flex-col gap-7 lg:w-[448px] lg:shrink-0">
                <app-section-title [eyebrow]="data().eyebrow" [title]="data().title" [headingId]="titleId" class="lg:pb-6" />
                <address class="not-italic">
                  <ul class="flex flex-col gap-4 md:gap-7">
                    @for (item of data().items; track $index) {
                      <li><app-contact-item [item]="item" /></li>
                    }
                  </ul>
                </address>
              </div>
              <app-contact-map class="h-[280px] md:h-[364px] lg:h-auto lg:min-h-[364px] lg:flex-1" [map]="data().map" />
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
}
