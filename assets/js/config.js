// Site configuration. Edit these values without touching the rest of the code.
export const CONFIG = {
  // Languages available and the default one.
  languages: ['es', 'en'],
  defaultLang: 'es',

  // Where the contact forms are sent. Leave empty to run in demo mode
  // (forms validate but nothing is sent). Works with services that accept a
  // JSON POST, e.g. Formspree: 'https://formspree.io/f/xxxxxxx'.
  formEndpoint: '',

  // Route keys and their slug in each language: #<lang>-<slug>
  routes: {
    home:    { es: 'inicio',              en: 'home' },
    haizea:  { es: 'haizea',              en: 'haizea' },
    tech:    { es: 'diseno-y-tecnologia', en: 'design-and-technology' },
    plus:    { es: 'velora-plus',         en: 'velora-plus' },
    gallery: { es: 'galeria',             en: 'gallery' },
    brand:   { es: 'marca',               en: 'brand' },
    business: { es: 'empresas',           en: 'business' },
    contact: { es: 'contacto',            en: 'contact' },
    strategy: { es: 'estrategia',         en: 'strategy' },
    privacy: { es: 'privacidad',          en: 'privacy' }
  },

  // Order of the main navigation.
  nav: ['home', 'haizea', 'tech', 'plus', 'business', 'gallery', 'brand', 'contact'],

  // Public URL, used for absolute links (Open Graph, campaign QR codes).
  siteUrl: 'https://ffraileand.github.io/velora-web/',

  // Cities with bus-shelter QR codes (utm_content).
  campaignCities: ['bilbao', 'madrid', 'zaragoza']
};
