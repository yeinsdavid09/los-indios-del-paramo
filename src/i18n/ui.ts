// Fixed interface text that the client does not edit (accessibility labels, headings
// of shared components). Content the client edits lives in src/content/.
import type { Locale } from './config';

const es = {
  skipToContent: 'Saltar al contenido',
  mainNav: 'Navegación principal',
  openMenu: 'Abrir menú',
  closeMenu: 'Cerrar menú',
  language: 'Idioma',
  contact: 'Contacto',
  address: 'Dirección',
  pages: 'Páginas',
  scrollHint: 'Ver más',
  hours: 'Horarios',
  followUs: 'Síguenos',
  whatsappLabel: 'Escríbenos por WhatsApp',
  opensInNewTab: '(se abre en una pestaña nueva)',
  rights: 'Todos los derechos reservados.',
  developedBy: 'Desarrollado por',
  callWon: 'Ganadores',
  listenSpotify: 'Escuchar en Spotify',
  playSong: 'Reproducir',
  listenYoutube: 'Ver en YouTube',
  musicians: 'Músicos en escena',
  formats: 'Formatos',
  repertoire: 'Repertorio de ejemplo',
  repertoireNote: 'Puede variar según el evento.',
  rider: 'Rider técnico',
  phone: 'Teléfono y WhatsApp',
  email: 'Correo',
  city: 'Ciudad',
  instagram: 'Instagram',
  notFoundTitle: 'Página no encontrada',
  notFoundBody: 'La página que buscas no existe o cambió de dirección.',
  backHome: 'Volver al inicio',
};

type Dictionary = Record<keyof typeof es, string>;

const en: Dictionary = {
  skipToContent: 'Skip to content',
  mainNav: 'Main navigation',
  openMenu: 'Open menu',
  closeMenu: 'Close menu',
  language: 'Language',
  contact: 'Contact',
  address: 'Address',
  pages: 'Pages',
  scrollHint: 'See more',
  hours: 'Opening hours',
  followUs: 'Follow us',
  whatsappLabel: 'Message us on WhatsApp',
  opensInNewTab: '(opens in a new tab)',
  rights: 'All rights reserved.',
  developedBy: 'Developed by',
  callWon: 'Winners',
  listenSpotify: 'Listen on Spotify',
  playSong: 'Play',
  listenYoutube: 'Watch on YouTube',
  musicians: 'Musicians on stage',
  formats: 'Formats',
  repertoire: 'Sample repertoire',
  repertoireNote: 'It may vary with the event.',
  rider: 'Technical rider',
  phone: 'Phone and WhatsApp',
  email: 'Email',
  city: 'City',
  instagram: 'Instagram',
  notFoundTitle: 'Page not found',
  notFoundBody: 'The page you are looking for does not exist or has moved.',
  backHome: 'Back to home',
};

const dictionaries: Record<Locale, Dictionary> = { es, en };

export function useTranslations(locale: Locale): Dictionary {
  return dictionaries[locale];
}
