/**
 * Forma que debe tener la configuración de la landing.
 * Está explicada en docs/contrato-configuracion.md. Si cambias algo aquí, actualiza también ese documento.
 */

/** Variantes que tiene cada sección. Es la única lista de variantes del proyecto. */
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

/** Imagen o ícono que se carga desde un enlace. Si no hay enlace se muestra un recuadro gris. */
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
  /** Nombre de la fuente, por ejemplo 'Montserrat', sans-serif. */
  family: string;
  /** Enlace opcional para descargar la fuente, por ejemplo desde Google Fonts. */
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
  /** Logo para fondos claros, se usa en el menú superior. */
  logo: ImageAsset;
  slogan: string;
}

export interface NavItem {
  label: string;
  /** Nombre de la sección a la que lleva, sin el símbolo #. */
  target: string;
}

export interface HeaderConfig {
  navItems: NavItem[];
}

/** Textos de apoyo que no se ven en el diseño, como los que leen los lectores de pantalla. */
export interface UiLabels {
  openMenu: string;
  closeMenu: string;
  mainNavigation: string;
  previous: string;
  next: string;
  goToSlide: string;
  carousel: string;
  slide: string;
  zoomIn: string;
  zoomOut: string;
  /** Nombre del grupo de botones que eligen la sucursal en el mapa. */
  mapLocations: string;
}

export interface SectionConfig<K extends SectionKey, D> {
  enabled: boolean;
  layout: SectionLayout<K>;
  /** Nombre de la sección, usado por los enlaces del menú para llegar a ella. */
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
  /** Tiempo entre una imagen y la siguiente, en milisegundos. Si está vacío o es 0, no avanza solo. */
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

/** Textos del acceso "Ver más" y de la vista con todos los servicios. */
export interface ServicesSeeAll {
  /** Título de la tarjeta "Ver más" en v1 y v2, y texto del enlace en v3. */
  title: string;
  /** Texto de la tarjeta "Ver más". */
  description: string;
  /** Título de la vista con todos los servicios. */
  pageTitle: string;
  /** Texto del enlace para volver a la landing. */
  backLabel: string;
}

export interface ServicesData extends SectionHeading {
  items: ServiceItem[];
  /** Si existe, la sección muestra "Ver más" y la landing tiene la vista con todos los servicios. */
  seeAll?: ServicesSeeAll;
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
  /** Imagen de fondo opcional. Si no hay, se usan los colores del tema. */
  background?: ImageAsset;
}

export interface TextBlock {
  title: string;
  text: string;
}

export interface AboutData extends SectionHeading {
  description: string;
  /** Título de la tarjeta con la descripción en la variante de tres columnas. */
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
  /** Usuario o nombre de la cuenta, por ejemplo @puntopymes. Si no hay, se muestra el nombre de la red. */
  handle?: string;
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
  /** Texto en negrita opcional. Si no hay, solo se muestra el dato. */
  label?: string;
  value: string;
  /** Enlace opcional, por ejemplo a un teléfono, un correo o WhatsApp. */
  url?: string;
  /** Sucursal del mapa que se marca al hacer clic en este dato. Es el id de una de map.locations. */
  locationId?: string;
}

export interface MapLocation {
  /** Identificador para enlazar la sucursal desde los datos de contacto. */
  id: string;
  /** Texto del botón del mapa. */
  name: string;
  /** Texto de la etiqueta sobre el marcador. */
  pinLabel: string;
  lat: number;
  lng: number;
}

export interface MapConfig {
  zoom: number;
  /** La primera sucursal es la que se muestra al cargar. */
  locations: MapLocation[];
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
  contactLabel: string;
  socialsLabel: string;
  socials: SocialLink[];
  contactItems: ContactItem[];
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
