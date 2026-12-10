import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { environment } from '../../../environments/environment';
import { LandingConfig, SectionKey, SectionLayout } from '../../core/models/landing-config.model';
import { VariantStateService } from '../../core/services/variant-state.service';
import { VariantFade } from '../../shared/ui/variant-switcher/variant-fade';
import { VariantSwitcher } from '../../shared/ui/variant-switcher/variant-switcher';
import { Footer } from './layout/footer/footer';
import { Navbar } from './layout/navbar/navbar';
import { AboutSection } from './sections/about/about-section';
import { ClientsSection } from './sections/clients/clients-section';
import { ContactSection } from './sections/contact/contact-section';
import { CtaSection } from './sections/cta/cta-section';
import { HeroSection } from './sections/hero/hero-section';
import { ServicesSection } from './sections/services/services-section';
import { StatsSection } from './sections/stats/stats-section';
import { SuccessCasesSection } from './sections/success-cases/success-cases-section';
import { TeamSection } from './sections/team/team-section';
import { TestimonialsSection } from './sections/testimonials/testimonials-section';

@Component({
  selector: 'app-landing-page',
  imports: [
    Navbar,
    Footer,
    HeroSection,
    ClientsSection,
    ServicesSection,
    SuccessCasesSection,
    CtaSection,
    AboutSection,
    StatsSection,
    TeamSection,
    TestimonialsSection,
    ContactSection,
    VariantSwitcher, // TEMPORAL: eliminar cuando el SetPanel configure el layout
    VariantFade, // TEMPORAL: eliminar cuando el SetPanel configure el layout
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './landing.page.html',
})
export class LandingPage {
  readonly config = input.required<LandingConfig>();

  // TEMPORAL: eliminar cuando el SetPanel configure el layout
  protected readonly showVariantSwitcher = environment.showVariantSwitcher;
  // TEMPORAL: eliminar cuando el SetPanel configure el layout
  private readonly variantState = inject(VariantStateService);

  /** Variante que se muestra: la elegida con el botón temporal o, si no hay, la de la configuración. */
  protected layout<K extends SectionKey>(section: K): SectionLayout<K> {
    // TEMPORAL: eliminar cuando el SetPanel configure el layout. Dejar solo la variante de la configuración.
    const override = this.variantState.override(section) as SectionLayout<K> | undefined;
    return override ?? this.config().sections[section].layout;
  }
}
