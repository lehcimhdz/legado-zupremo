export type SocialLinks = {
  facebook: string;
  youtube: string;
};

export type BandInfo = {
  name: string;
  tagline: string;
  genre: string;
  origin: string;
  originShort: string;
  foundingDate: string;
  foundingYear: number;
  description: string[];
  social: SocialLinks;
  bookingEmail: string;
  whatsappNumber: string | null;
};

const FACEBOOK_URL = import.meta.env.VITE_FACEBOOK_URL ?? 'https://www.facebook.com/legadozupremo';

const YOUTUBE_URL = import.meta.env.VITE_YOUTUBE_URL ?? 'https://www.youtube.com/@LegadoZupremo';

const BOOKING_EMAIL = import.meta.env.VITE_BOOKING_EMAIL ?? 'contacto@legadozupremo.mx';

const WHATSAPP_NUMBER = (import.meta.env.VITE_WHATSAPP_NUMBER ?? '').replace(/\D/g, '');

export const band: BandInfo = {
  name: 'Legado Zupremo',
  tagline: 'Norteño desde Tultitlán · Desde 1999',
  genre: 'Norteño',
  origin: 'Tultitlán de Mariano Escobedo, Estado de México, México',
  originShort: 'Tultitlán, Estado de México',
  foundingDate: '1999-11-25',
  foundingYear: 1999,
  description: [
    'Legado Zupremo nació el 25 de noviembre de 1999 en Tultitlán de Mariano Escobedo, ' +
      'Estado de México. Desde entonces, el grupo ha llevado el norteño a plazas, ' +
      'salones y fiestas patronales del centro del país, manteniendo viva una tradición ' +
      'que pasa de generación en generación.',
    'Su repertorio mezcla el norteño clásico con huapango bien plantado y popurrís de ' +
      'los grandes —como los Invasores de Nuevo León—, ese sello que la gente reconoce ' +
      'desde los primeros acordes del bajo sexto y el acordeón.',
    'Más de dos décadas tocando para la raza, con la misma idea con la que arrancaron: ' +
      'no hay fiesta sin música de verdad, y la música de verdad se toca con respeto, ' +
      'con ritmo y con corazón.',
  ],
  social: {
    facebook: FACEBOOK_URL,
    youtube: YOUTUBE_URL,
  },
  bookingEmail: BOOKING_EMAIL,
  whatsappNumber: WHATSAPP_NUMBER || null,
};

export const whatsappUrl = (message: string): string | null => {
  if (!band.whatsappNumber) return null;
  return `https://wa.me/${band.whatsappNumber}?text=${encodeURIComponent(message)}`;
};
