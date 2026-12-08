import { DOCUMENT } from '@angular/common';
import { Injectable, effect, inject } from '@angular/core';
import { ThemeConfig } from '../models/landing-config.model';
import { LandingConfigService } from './landing-config.service';

const FONT_LINK_ATTR = 'data-landing-font';

/**
 * Aplica a toda la página los colores, fuentes y bordes que vienen en la configuración.
 * styles.css los conecta con Tailwind, así las plantillas no llevan colores fijos.
 */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  private readonly configService = inject(LandingConfigService);

  constructor() {
    effect(() => {
      const config = this.configService.config();
      if (config) {
        this.apply(config.theme);
        this.document.title = config.company.name;
      }
    });
  }

  private apply(theme: ThemeConfig): void {
    const root = this.document.documentElement.style;

    for (const [key, value] of Object.entries(theme.colors)) {
      root.setProperty(`--lp-color-${toKebab(key)}`, value);
    }
    for (const [key, font] of Object.entries(theme.fonts)) {
      root.setProperty(`--lp-font-${toKebab(key)}`, font.family);
    }
    for (const [key, value] of Object.entries(theme.radii)) {
      root.setProperty(`--lp-radius-${toKebab(key)}`, value);
    }

    this.loadFonts(Object.values(theme.fonts).map((font) => font.url));
  }

  private loadFonts(urls: (string | undefined)[]): void {
    const head = this.document.head;
    head.querySelectorAll(`link[${FONT_LINK_ATTR}]`).forEach((link) => link.remove());

    for (const url of new Set(urls.filter((u): u is string => !!u))) {
      const link = this.document.createElement('link');
      link.rel = 'stylesheet';
      link.href = url;
      link.setAttribute(FONT_LINK_ATTR, '');
      head.appendChild(link);
    }
  }
}

function toKebab(value: string): string {
  return value.replace(/[A-Z]/g, (char) => `-${char.toLowerCase()}`);
}
