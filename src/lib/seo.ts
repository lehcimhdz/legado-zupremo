import { band } from '@/data/band';

export const SITE_URL = import.meta.env.VITE_SITE_URL ?? 'https://legadozupremo.netlify.app';

export const PAGE_TITLE = `${band.name} — Norteño desde Tultitlán`;

export const PAGE_DESCRIPTION =
  'Legado Zupremo, grupo norteño de Tultitlán, Estado de México. Desde 1999 ' +
  'tocando huapango, popurrís y norteño en vivo. Escucha en YouTube o ' +
  'contrata al grupo para tu evento.';

export const OG_IMAGE = `${SITE_URL.replace(/\/$/, '')}/og-image.png`;

export type MusicGroupSchema = {
  '@context': 'https://schema.org';
  '@type': 'MusicGroup';
  name: string;
  genre: string;
  foundingDate: string;
  foundingLocation: {
    '@type': 'Place';
    name: string;
  };
  url: string;
  sameAs: string[];
};

export function buildMusicGroupSchema(): MusicGroupSchema {
  return {
    '@context': 'https://schema.org',
    '@type': 'MusicGroup',
    name: band.name,
    genre: band.genre,
    foundingDate: band.foundingDate,
    foundingLocation: {
      '@type': 'Place',
      name: band.origin,
    },
    url: SITE_URL,
    sameAs: [band.social.youtube, band.social.facebook],
  };
}

export function buildSchemaJson(): string {
  return JSON.stringify(buildMusicGroupSchema());
}
