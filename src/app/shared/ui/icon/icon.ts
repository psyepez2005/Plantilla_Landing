import { ChangeDetectionStrategy, Component, input } from '@angular/core';

export type IconName =
  | 'chevron-left'
  | 'chevron-right'
  | 'arrow-left'
  | 'arrow-right'
  | 'menu'
  | 'close'
  | 'quote'
  | 'image'
  | 'map-pin'
  | 'plus'
  | 'minus'
  | 'arrow-up-right';

/**
 * Íconos fijos del diseño, como flechas y menú. Toman el color del texto que los rodea.
 * Los demás íconos, como los de redes, contacto y cifras, vienen de la configuración.
 */
@Component({
  selector: 'app-icon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'inline-flex shrink-0', 'aria-hidden': 'true' },
  template: `
    @switch (name()) {
      @case ('chevron-left') {
        <svg [attr.width]="size()" [attr.height]="size()" viewBox="0 0 22 22" fill="none">
          <path d="M13.75 16.5 8.25 11l5.5-5.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      }
      @case ('chevron-right') {
        <svg [attr.width]="size()" [attr.height]="size()" viewBox="0 0 22 22" fill="none">
          <path d="m8.25 16.5 5.5-5.5-5.5-5.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      }
      @case ('arrow-left') {
        <svg [attr.width]="size()" [attr.height]="size()" viewBox="0 0 12 12" fill="none">
          <path d="M2.869 6.75 7.069 10.95 6 12 0 6l6-6 1.069 1.05-4.2 4.2H12v1.5H2.869Z" fill="currentColor" />
        </svg>
      }
      @case ('arrow-right') {
        <svg [attr.width]="size()" [attr.height]="size()" viewBox="0 0 12 12" fill="none">
          <path d="M9.131 6.75H0v-1.5h9.131l-4.2-4.2L6 0l6 6-6 6-1.069-1.05 4.2-4.2Z" fill="currentColor" />
        </svg>
      }
      @case ('menu') {
        <svg [attr.width]="size()" [attr.height]="size()" viewBox="0 0 24 24" fill="none">
          <path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      }
      @case ('close') {
        <svg [attr.width]="size()" [attr.height]="size()" viewBox="0 0 24 24" fill="none">
          <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      }
      @case ('quote') {
        <svg [attr.width]="size()" [attr.height]="size()" viewBox="0 0 32 32" fill="none">
          <path
            d="M4 28c4 0 9.333-1.333 9.333-10.667V6.667C13.333 5 12.325 3.977 10.667 4H5.333C3.667 4 2.667 5 2.667 6.63v8.037c0 1.666 1 2.666 2.666 2.666 1.334 0 1.334 0 1.334 1.334V20c0 1.333-1.334 2.667-2.667 2.667s-1.333.01-1.333 1.374v2.626C2.667 28 2.667 28 4 28ZM20 28c4 0 9.333-1.333 9.333-10.667V6.667C29.333 5 28.324 3.977 26.667 4h-5.334c-1.666 0-2.666 1-2.666 2.63v8.037c0 1.666 1 2.666 2.666 2.666h1c0 3 .334 5.334-3.666 5.334v4C18.667 28 18.667 28 20 28Z"
            stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      }
      @case ('image') {
        <svg [attr.width]="size()" [attr.height]="size()" viewBox="0 0 32 32" fill="none">
          <path d="M6.667 4h18.666A2.667 2.667 0 0 1 28 6.667v18.666A2.667 2.667 0 0 1 25.333 28H6.667A2.667 2.667 0 0 1 4 25.333V6.667A2.667 2.667 0 0 1 6.667 4Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
          <path d="M14.667 12a2.667 2.667 0 1 1-5.334 0 2.667 2.667 0 0 1 5.334 0ZM28 20l-4.133-4.133a2.667 2.667 0 0 0-3.734 0L8 28" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      }
      @case ('map-pin') {
        <svg [attr.width]="size()" [attr.height]="size()" viewBox="0 0 36 36" fill="none">
          <path d="M18 3C12.2 3 7.5 7.7 7.5 13.5 7.5 21.375 18 33 18 33s10.5-11.625 10.5-19.5C28.5 7.7 23.8 3 18 3Zm0 14.25a3.75 3.75 0 1 1 0-7.5 3.75 3.75 0 0 1 0 7.5Z" fill="currentColor" />
        </svg>
      }
      @case ('plus') {
        <svg [attr.width]="size()" [attr.height]="size()" viewBox="0 0 24 24" fill="none">
          <path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
        </svg>
      }
      @case ('arrow-up-right') {
        <svg [attr.width]="size()" [attr.height]="size()" viewBox="0 0 24 24" fill="none">
          <path d="M7 17 17 7M9 7h8v8" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      }
      @case ('minus') {
        <svg [attr.width]="size()" [attr.height]="size()" viewBox="0 0 24 24" fill="none">
          <path d="M5 12h14" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
        </svg>
      }
    }
  `,
})
export class Icon {
  readonly name = input.required<IconName>();
  readonly size = input<number>(24);
}
