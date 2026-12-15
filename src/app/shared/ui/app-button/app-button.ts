import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

export type AppButtonVariant = 'primary' | 'outline-light' | 'outline-dark';

const VARIANT_CLASSES: Record<AppButtonVariant, string> = {
  primary: 'border-primary bg-primary text-on-dark hover:border-primary-dark hover:bg-primary-dark',
  'outline-light': 'border-on-dark text-on-dark hover:bg-on-dark hover:text-ink',
  'outline-dark': 'border-ink text-ink hover:bg-ink hover:text-on-dark',
};

/** Botón del diseño en sus tres estilos: relleno, con borde y con borde claro. Funciona como enlace. */
@Component({
  selector: 'app-button',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'contents' },
  template: `
    <a
      [href]="href()"
      class="text-label-button inline-flex items-center justify-center border-2 px-10 py-[18px] text-center transition-colors"
      [class]="classes()"
    >
      {{ label() }}
    </a>
  `,
})
export class AppButton {
  readonly label = input.required<string>();
  readonly href = input.required<string>();
  readonly variant = input<AppButtonVariant>('primary');
  readonly radius = input<'sm' | 'md'>('sm');
  readonly block = input<boolean>(false);

  protected readonly classes = computed(
    () =>
      `${VARIANT_CLASSES[this.variant()]} ${this.radius() === 'md' ? 'rounded-md' : 'rounded-sm'} ${
        this.block() ? 'w-full' : ''
      }`,
  );
}
