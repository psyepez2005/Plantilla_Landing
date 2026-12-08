import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import { Icon } from '../icon/icon';

/**
 * Imagen que se carga desde un enlace. Si no hay enlace o no carga, muestra un recuadro gris.
 * El tamaño se define con clases donde se usa la imagen.
 */
@Component({
  selector: 'app-image',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block overflow-hidden' },
  template: `
    @if (showImage()) {
      <img
        class="size-full"
        [class.object-cover]="fit() === 'cover'"
        [class.object-contain]="fit() === 'contain'"
        [src]="src()"
        [alt]="alt()"
        [attr.loading]="eager() ? 'eager' : 'lazy'"
        [attr.fetchpriority]="eager() ? 'high' : null"
        decoding="async"
        (error)="failedSrc.set(src())"
      />
    } @else {
      <div
        class="flex size-full items-center justify-center"
        [class]="placeholderClass()"
        role="img"
        [attr.aria-label]="alt() || null"
      >
        @if (showPlaceholderIcon()) {
          <app-icon name="image" [size]="32" />
        }
      </div>
    }
  `,
})
export class AppImage {
  readonly src = input<string | null | undefined>(null);
  readonly alt = input<string>('');
  readonly fit = input<'cover' | 'contain'>('cover');
  readonly eager = input<boolean>(false);
  readonly placeholderClass = input<string>('bg-surface-alt text-secondary');
  readonly showPlaceholderIcon = input<boolean>(true);

  protected readonly failedSrc = signal<string | null | undefined>(undefined);
  protected readonly showImage = computed(() => {
    const src = this.src();
    return !!src && this.failedSrc() !== src;
  });
}
