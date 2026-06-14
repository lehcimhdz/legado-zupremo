export type SocialLinks = {
  facebook: string;
  youtube: string;
  instagram: string | null;
  tiktok: string | null;
  spotify: string | null;
};

export type BandInfo = {
  name: string;
  tagline: string;
  genre: string;
  origin: string;
  originShort: string;
  description: string[];
  social: SocialLinks;
  whatsappNumber: string;
};

const FACEBOOK_URL = import.meta.env.VITE_FACEBOOK_URL ?? 'https://www.facebook.com/legadozupremo';

const YOUTUBE_URL = import.meta.env.VITE_YOUTUBE_URL ?? 'https://www.youtube.com/@LegadoZupremo';

const INSTAGRAM_URL = import.meta.env.VITE_INSTAGRAM_URL ?? null;
const TIKTOK_URL = import.meta.env.VITE_TIKTOK_URL ?? null;
const SPOTIFY_URL = import.meta.env.VITE_SPOTIFY_URL ?? null;

const WHATSAPP_NUMBER = (import.meta.env.VITE_WHATSAPP_NUMBER ?? '525641968174').replace(/\D/g, '');

export const band: BandInfo = {
  name: 'Legado Zupremo',
  tagline: 'Norteño desde Tultitlán',
  genre: 'Norteño',
  origin: 'Tultitlán de Mariano Escobedo, Estado de México, México',
  originShort: 'Tultitlán, Estado de México',
  description: [
    'Legado Zupremo es un grupo norteño nacido en Tultitlán de Mariano Escobedo, ' +
      'Estado de México. Hemos llevado el norteño a plazas, salones y fiestas ' +
      'patronales del centro del país, manteniendo viva una tradición que pasa de ' +
      'generación en generación.',
    'Nuestro repertorio mezcla el norteño clásico con huapango bien plantado y ' +
      'popurrís de los grandes —como los Invasores de Nuevo León—, ese sello que la ' +
      'gente reconoce desde los primeros acordes del bajo sexto y el acordeón.',
    'Tocamos para la raza con la misma idea de siempre: no hay fiesta sin música de ' +
      'verdad, y la música de verdad se toca con respeto, con ritmo y con corazón.',
  ],
  social: {
    facebook: FACEBOOK_URL,
    youtube: YOUTUBE_URL,
    instagram: INSTAGRAM_URL,
    tiktok: TIKTOK_URL,
    spotify: SPOTIFY_URL,
  },
  whatsappNumber: WHATSAPP_NUMBER,
};

export const whatsappUrl = (message: string): string =>
  `https://wa.me/${band.whatsappNumber}?text=${encodeURIComponent(message)}`;

export const BOOKING_MESSAGE =
  'Hola, estoy interesado en contratar a Legado Zupremo para un evento. ¿Tienen disponibilidad?';

export const bookingWhatsappUrl = (): string => whatsappUrl(BOOKING_MESSAGE);
