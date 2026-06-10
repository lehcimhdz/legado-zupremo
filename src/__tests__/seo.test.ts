import { describe, it, expect } from 'vitest';
import { buildMusicGroupSchema, buildSchemaJson } from '@/lib/seo';
import { band } from '@/data/band';

describe('seo / MusicGroup schema', () => {
  it('matches the canonical MusicGroup shape with band data', () => {
    const schema = buildMusicGroupSchema();
    expect(schema['@context']).toBe('https://schema.org');
    expect(schema['@type']).toBe('MusicGroup');
    expect(schema.name).toBe(band.name);
    expect(schema.genre).toBe('Norteño');
    expect(schema.foundingDate).toBe('1999-11-25');
    expect(schema.foundingLocation).toEqual({
      '@type': 'Place',
      name: band.origin,
    });
  });

  it('includes both YouTube and Facebook in sameAs', () => {
    const schema = buildMusicGroupSchema();
    expect(schema.sameAs).toContain(band.social.youtube);
    expect(schema.sameAs).toContain(band.social.facebook);
  });

  it('serializes to valid JSON', () => {
    const json = buildSchemaJson();
    const parsed = JSON.parse(json);
    expect(parsed['@type']).toBe('MusicGroup');
  });
});
