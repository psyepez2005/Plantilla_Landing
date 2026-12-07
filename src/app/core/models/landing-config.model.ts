/**
 * Contrato de configuración de la landing.
 * Documentado en docs/contrato-configuracion.md. Cualquier cambio aquí debe reflejarse allí.
 */

/** Variantes disponibles por sección. Es la única fuente de verdad del catálogo de layouts. */
export const SECTION_LAYOUTS = {
  hero: ['v1', 'v2'],
  clients: ['v1'],
  services: ['v1', 'v2', 'v3'],
  successCases: ['v1', 'v2', 'v3'],
  cta: ['v1', 'v2'],
  about: ['v1', 'v2', 'v3', 'v4'],
  stats: ['v1', 'v2', 'v3'],
  team: ['v1', 'v2', 'v3'],
  testimonials: ['v1', 'v2'],
  contact: ['v1'],
} as const;

export type SectionKey = keyof typeof SECTION_LAYOUTS;
export type SectionLayout<K extends SectionKey> = (typeof SECTION_LAYOUTS)[K][number];
export type AnyLayout = SectionLayout<SectionKey>;

/** Imagen o ícono servido por URL. `url: null` muestra el placeholder. */
export interface ImageAsset {
  url: string | null;
  alt: string;
}

export type ButtonStyle = 'primary' | 'secondary';

export interface LinkButton {
  label: string;
  url: string;
  style: ButtonStyle;
}

export interface FontDefinition {
  /** Valor CSS de `font-family`, p. ej. `'Montserrat', sans-serif`. */
  family: string;
  /** Hoja de estilos opcional (p. ej. Google Fonts) para cargar la fuente. */
  url?: string;
}

export interface ThemeColors {
  primary: string;
  primaryDark: string;
  accent: string;
  ink: string;
  heading: string;
  body: string;
  muted: string;
  secondary: string;
  line: string;
  surface: string;
  surfaceAlt: string;
  surfaceDark: string;
  onDark: string;
  overlayStart: string;
  overlayMiddle: string;
  overlayEnd: string;
}

export interface ThemeFonts {
  body: FontDefinition;
  heading: FontDefinition;
  label: FontDefinition;
  accent: FontDefinition;
}

export interface ThemeRadii {
  sm: string;
  md: string;
  lg: string;
  xl: string;
}

export interface ThemeConfig {
  colors: ThemeColors;
  fonts: ThemeFonts;
  radii: ThemeRadii;
}

export interface CompanyConfig {
  name: string;
  /** Logo horizontal para fondos claros (header). */
  logo: ImageAsset;
  slogan: string;
}

export interface NavItem {
  label: string;
  /** Id de la sección destino (sin `#`). */
  target: string;
}

export interface HeaderConfig {
  navItems: NavItem[];
}

/** Textos de interfaz (accesibilidad y estados) que no forman parte del diseño visible. */
export interface UiLabels {
  openMenu: string;
  closeMenu: string;
  mainNavigation: string;
  previous: string;
  next: string;
  goToSlide: string;
  carousel: string;
  slide: string;
  loading: string;
  loadError: string;
}

export interface SectionConfig<K extends SectionKey, D> {
  enabled: boolean;
  layout: SectionLayout<K>;
  /** Id del ancla HTML de la sección (destino de los ítems del navbar). */
  anchorId: string;
  data: D;
}

export interface HeroSlide {
  background: ImageAsset;
  title: string;
  subtitle: string;
  buttons: LinkButton[];
}

export interface HeroData {
  slides: HeroSlide[];
  /** Milisegundos entre slides. Sin valor (o 0) no hay autoplay. */
  autoplayMs?: number;
}

export interface ClientCompany {
  name: string;
  logo: ImageAsset;
}

export interface ClientsData {
  title: string;
  companies: ClientCompany[];
}

export interface SectionHeading {
  eyebrow: string;
  title: string;
}

export interface ServiceItem {
  image: ImageAsset;
  title: string;
  description: string;
}

export interface ServicesData extends SectionHeading {
  items: ServiceItem[];
}

export interface SuccessCase {
  image: ImageAsset;
  title: string;
  description: string;
}

export interface SuccessCasesData extends SectionHeading {
  cases: SuccessCase[];
}

export interface CtaData {
  title: string;
  subtitle: string;
  buttons: LinkButton[];
  /** Imagen de fondo opcional. Sin valor se usan los colores del tema. */
  background?: ImageAsset;
}

export interface TextBlock {
  title: string;
  text: string;
}

export interface AboutData extends SectionHeading {
  description: string;
  /** Título de la tarjeta que muestra la descripción en la variante de tres columnas. */
  descriptionLabel: string;
  textBlocks: TextBlock[];
}

export interface StatItem {
  value: string;
  label: string;
  icon: ImageAsset;
}

export interface StatsData {
  stats: StatItem[];
}

export interface SocialLink {
  network: string;
  url: string;
  iconUrl: string;
}

export interface TeamMember {
  photo: ImageAsset;
  name: string;
  role: string;
  socials?: SocialLink[];
}

export interface TeamData extends SectionHeading {
  members: TeamMember[];
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
  photo: ImageAsset;
}

export interface TestimonialsData {
  title: string;
  items: Testimonial[];
  autoplayMs?: number;
}

export interface ContactItem {
  icon: ImageAsset;
  /** Etiqueta en negrita. Opcional: sin ella solo se muestra el valor. */
  label?: string;
  value: string;
  /** Enlace opcional (`tel:`, `mailto:`, `https://wa.me/...`). */
  url?: string;
}

export interface MapConfig {
  lat: number;
  lng: number;
  zoom: number;
  pinLabel: string;
}

export interface ContactData extends SectionHeading {
  items: ContactItem[];
  map: MapConfig;
}

export interface SectionsConfig {
  hero: SectionConfig<'hero', HeroData>;
  clients: SectionConfig<'clients', ClientsData>;
  services: SectionConfig<'services', ServicesData>;
  successCases: SectionConfig<'successCases', SuccessCasesData>;
  cta: SectionConfig<'cta', CtaData>;
  about: SectionConfig<'about', AboutData>;
  stats: SectionConfig<'stats', StatsData>;
  team: SectionConfig<'team', TeamData>;
  testimonials: SectionConfig<'testimonials', TestimonialsData>;
  contact: SectionConfig<'contact', ContactData>;
}

export interface FooterBrand {
  /** Logo para fondo oscuro. */
  logo: ImageAsset;
  name: string;
  descriptor: string;
}

export interface LegalLink {
  label: string;
  url: string;
}

export interface FooterConfig {
  brand: FooterBrand;
  description: string;
  socialsLabel: string;
  socials: SocialLink[];
  contactItems: ContactItem[];
  gallery: ImageAsset[];
  copyright: string;
  legalLinks: LegalLink[];
}

export interface LandingConfig {
  company: CompanyConfig;
  theme: ThemeConfig;
  ui: UiLabels;
  header: HeaderConfig;
  sections: SectionsConfig;
  footer: FooterConfig;
}
