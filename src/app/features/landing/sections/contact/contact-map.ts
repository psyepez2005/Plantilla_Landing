import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  computed,
  effect,
  inject,
  input,
  output,
  viewChild,
} from '@angular/core';
import { DOCUMENT } from '@angular/common';
import type { Map as LeafletMap, Marker } from 'leaflet';
import { MapConfig, MapLocation, UiLabels } from '../../../../core/models/landing-config.model';
import { Icon } from '../../../../shared/ui/icon/icon';

/** Crédito que OpenStreetMap pide mostrar en sus mapas. */
const OSM_TILES = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';
const OSM_ATTRIBUTION = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>';

const PIN_SVG =
  '<svg class="relative" width="40" height="40" viewBox="0 0 36 36" fill="none" aria-hidden="true"><path d="M18 3C12.2 3 7.5 7.7 7.5 13.5 7.5 21.375 18 33 18 33s10.5-11.625 10.5-19.5C28.5 7.7 23.8 3 18 3Zm0 14.25a3.75 3.75 0 1 1 0-7.5 3.75 3.75 0 0 1 0 7.5Z" fill="currentColor"/></svg>';

/** Duración del viaje del mapa de una sucursal a otra, en segundos. */
const FLY_SECONDS = 1.2;

/**
 * Mapa de OpenStreetMap en tonos grises, con el marcador y la etiqueta del diseño. No necesita clave.
 * Muestra una sucursal a la vez: los botones de abajo o los datos de contacto cambian cuál se marca.
 * La librería del mapa se descarga después, para que la página abra más rápido.
 */
@Component({
  selector: 'app-contact-map',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'lp-map relative block overflow-hidden rounded-lg border border-line bg-surface-alt' },
  template: `
    <div #container class="size-full" role="region" [attr.aria-label]="active()?.pinLabel"></div>

    @if (map().locations.length > 1) {
      <div
        class="absolute bottom-3 left-3 z-[1000] flex rounded-md bg-surface p-1 shadow-md md:bottom-4 md:left-4"
        role="group"
        [attr.aria-label]="ui().mapLocations"
      >
        @for (location of map().locations; track location.id) {
          @let isActive = location.id === active()?.id;
          <button
            type="button"
            class="font-accent rounded-sm px-3 py-2 text-xs leading-4 font-bold transition-colors duration-(--lp-motion-hover-duration) ease-out md:px-4 md:text-[13px]"
            [class]="isActive ? 'bg-heading text-on-dark' : 'text-body hover:text-primary'"
            [attr.aria-pressed]="isActive"
            (click)="locationChange.emit(location.id)"
          >
            {{ location.name }}
          </button>
        }
      </div>
    }

    <div class="absolute right-3 bottom-3 z-[1000] flex flex-col overflow-hidden rounded-md bg-surface shadow-md md:right-4 md:bottom-4">
      <button
        type="button"
        class="flex size-9 items-center justify-center text-ink transition-colors hover:bg-surface-alt hover:text-primary md:size-10"
        [attr.aria-label]="ui().zoomIn"
        (click)="leafletMap?.zoomIn()"
      >
        <app-icon name="plus" [size]="18" />
      </button>
      <span class="h-px bg-line" aria-hidden="true"></span>
      <button
        type="button"
        class="flex size-9 items-center justify-center text-ink transition-colors hover:bg-surface-alt hover:text-primary md:size-10"
        [attr.aria-label]="ui().zoomOut"
        (click)="leafletMap?.zoomOut()"
      >
        <app-icon name="minus" [size]="18" />
      </button>
    </div>
  `,
})
export class ContactMap {
  readonly map = input.required<MapConfig>();
  readonly ui = input.required<UiLabels>();
  /** Id de la sucursal marcada. */
  readonly activeId = input<string | null>(null);
  /** Se emite al elegir otra sucursal con los botones del mapa. */
  readonly locationChange = output<string>();

  protected readonly active = computed<MapLocation | undefined>(() => {
    const locations = this.map().locations;
    return locations.find((location) => location.id === this.activeId()) ?? locations[0];
  });

  private readonly document = inject(DOCUMENT);
  private readonly reducedMotion =
    this.document.defaultView?.matchMedia('(prefers-reduced-motion: reduce)').matches ?? false;
  private readonly container = viewChild.required<ElementRef<HTMLElement>>('container');
  protected leafletMap: LeafletMap | null = null;
  private marker: Marker | null = null;

  constructor() {
    afterNextRender(() => void this.init());

    effect(() => {
      const location = this.active();
      const zoom = this.map().zoom;
      if (this.leafletMap && this.marker && location) {
        this.marker.setLatLng([location.lat, location.lng]);
        this.updateLabel(location.pinLabel);
        if (this.reducedMotion) {
          this.leafletMap.setView([location.lat, location.lng], zoom);
        } else {
          this.leafletMap.flyTo([location.lat, location.lng], zoom, { duration: FLY_SECONDS });
        }
      }
    });

    inject(DestroyRef).onDestroy(() => this.leafletMap?.remove());
  }

  private async init(): Promise<void> {
    const L = await import('leaflet');
    const location = this.active();
    if (!location) {
      return;
    }

    this.leafletMap = L.map(this.container().nativeElement, {
      center: [location.lat, location.lng],
      zoom: this.map().zoom,
      scrollWheelZoom: false,
      zoomControl: false,
      attributionControl: false,
    });
    L.control.attribution({ position: 'topright', prefix: false }).addAttribution(OSM_ATTRIBUTION).addTo(this.leafletMap);
    L.tileLayer(OSM_TILES, { maxZoom: 19 }).addTo(this.leafletMap);

    const icon = L.divIcon({
      className: '',
      html: this.buildPin(location.pinLabel),
      iconSize: [0, 0],
      iconAnchor: [0, 0],
    });
    this.marker = L.marker([location.lat, location.lng], { icon, keyboard: false, interactive: false }).addTo(this.leafletMap);
  }

  /** Etiqueta oscura, marcador rojo y un halo suave alrededor, como en la referencia. */
  private buildPin(label: string): HTMLElement {
    const root = this.document.createElement('div');
    root.className = 'absolute flex -translate-x-1/2 -translate-y-full flex-col items-center';

    const tooltip = this.document.createElement('div');
    tooltip.className =
      'mb-2 flex items-center gap-2 rounded-md bg-heading px-3.5 py-2 whitespace-nowrap shadow-lg';
    const dot = this.document.createElement('span');
    dot.className = 'size-2 rounded-full bg-accent';
    const text = this.document.createElement('span');
    text.className = 'lp-pin-label font-accent text-xs leading-4 font-bold text-on-dark';
    text.textContent = label;
    tooltip.append(dot, text);

    const pin = this.document.createElement('span');
    pin.className = 'relative flex text-primary drop-shadow';
    const halo = this.document.createElement('span');
    halo.className = 'absolute top-1/2 left-1/2 size-24 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/15';
    pin.innerHTML = PIN_SVG;
    pin.prepend(halo);

    root.append(tooltip, pin);
    return root;
  }

  private updateLabel(label: string): void {
    const element = this.container().nativeElement.querySelector('.lp-pin-label');
    if (element) {
      element.textContent = label;
    }
  }
}
