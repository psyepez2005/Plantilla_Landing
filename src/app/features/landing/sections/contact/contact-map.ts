import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  effect,
  inject,
  input,
  viewChild,
} from '@angular/core';
import { DOCUMENT } from '@angular/common';
import type { Map as LeafletMap, Marker } from 'leaflet';
import { MapConfig } from '../../../../core/models/landing-config.model';

/** Atribución exigida por la licencia de los mapas de OpenStreetMap. */
const OSM_TILES = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';
const OSM_ATTRIBUTION = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>';

const PIN_SVG =
  '<svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true"><path d="M18 3C12.2 3 7.5 7.7 7.5 13.5 7.5 21.375 18 33 18 33s10.5-11.625 10.5-19.5C28.5 7.7 23.8 3 18 3Zm0 14.25a3.75 3.75 0 1 1 0-7.5 3.75 3.75 0 0 1 0 7.5Z" fill="currentColor"/></svg>';

/**
 * Mapa de Leaflet + OpenStreetMap (sin API key) con el pin y la etiqueta del diseño.
 * Leaflet se carga de forma diferida para no pesar en la carga inicial.
 */
@Component({
  selector: 'app-contact-map',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block overflow-hidden rounded-lg border border-line bg-surface-alt' },
  template: `<div #container class="size-full" role="region" [attr.aria-label]="map().pinLabel"></div>`,
})
export class ContactMap {
  readonly map = input.required<MapConfig>();

  private readonly document = inject(DOCUMENT);
  private readonly container = viewChild.required<ElementRef<HTMLElement>>('container');
  private leafletMap: LeafletMap | null = null;
  private marker: Marker | null = null;

  constructor() {
    afterNextRender(() => void this.init());

    effect(() => {
      const { lat, lng, zoom, pinLabel } = this.map();
      if (this.leafletMap && this.marker) {
        this.leafletMap.setView([lat, lng], zoom);
        this.marker.setLatLng([lat, lng]);
        this.updateLabel(pinLabel);
      }
    });

    inject(DestroyRef).onDestroy(() => this.leafletMap?.remove());
  }

  private async init(): Promise<void> {
    const L = await import('leaflet');
    const { lat, lng, zoom, pinLabel } = this.map();

    this.leafletMap = L.map(this.container().nativeElement, {
      center: [lat, lng],
      zoom,
      scrollWheelZoom: false,
    });
    L.tileLayer(OSM_TILES, { attribution: OSM_ATTRIBUTION, maxZoom: 19 }).addTo(this.leafletMap);

    const icon = L.divIcon({
      className: '',
      html: this.buildPin(pinLabel),
      iconSize: [0, 0],
      iconAnchor: [0, 0],
    });
    this.marker = L.marker([lat, lng], { icon, keyboard: false, interactive: false }).addTo(this.leafletMap);
  }

  /** Etiqueta oscura + pin rojo, como el nodo "Central Pin & Tooltip" de Figma. */
  private buildPin(label: string): HTMLElement {
    const root = this.document.createElement('div');
    root.className = 'absolute flex -translate-x-1/2 -translate-y-full flex-col items-center';

    const tooltip = this.document.createElement('div');
    tooltip.className =
      'mb-1 flex items-center gap-1.5 rounded-md bg-heading px-3 py-1.5 whitespace-nowrap shadow-lg';
    const dot = this.document.createElement('span');
    dot.className = 'size-2 rounded-full bg-accent';
    const text = this.document.createElement('span');
    text.className = 'lp-pin-label font-accent text-[11px] leading-[16.5px] font-bold text-on-dark';
    text.textContent = label;
    tooltip.append(dot, text);

    const pin = this.document.createElement('span');
    pin.className = 'text-primary drop-shadow';
    pin.innerHTML = PIN_SVG;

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
