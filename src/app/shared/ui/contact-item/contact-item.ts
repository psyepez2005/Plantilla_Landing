import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { ContactItem as ContactItemData } from '../../../core/models/landing-config.model';
import { AppImage } from '../app-image/app-image';

/** Dato de contacto del diseño: ícono, texto en negrita y el dato. */
@Component({
  selector: 'app-contact-item',
  imports: [AppImage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'flex items-start gap-4' },
  template: `
    <app-image
      class="mt-px size-6 shrink-0"
      [src]="item().icon.url"
      [alt]="item().icon.alt"
      fit="contain"
      placeholderClass="bg-transparent"
      [showPlaceholderIcon]="false"
    />
    <span class="block text-base leading-[26px]" [class]="tone() === 'dark' ? 'text-on-dark' : 'text-ink'">
      @if (item().label) {
        <span class="font-semibold">{{ item().label }}</span>
        {{ ' ' }}
      }
      @if (item().url) {
        <a class="underline-offset-4 hover:underline" [href]="item().url">{{ item().value }}</a>
      } @else {
        {{ item().value }}
      }
    </span>
  `,
})
export class ContactItem {
  readonly item = input.required<ContactItemData>();
  readonly tone = input<'light' | 'dark'>('light');
}
