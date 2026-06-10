import { describe, it, expect } from 'vitest';
import { buildMailto } from '@/lib/mailto';
import { band } from '@/data/band';

describe('buildMailto', () => {
  it('builds a mailto: link with the booking email, subject and body', () => {
    const href = buildMailto({
      name: 'Juan',
      event: 'XV años',
      date: '2026-08-15',
      city: 'Tultitlán',
      message: 'Queremos contratar al grupo.',
    });
    expect(href.startsWith(`mailto:${band.bookingEmail}?`)).toBe(true);
    const url = new URL(href);
    expect(url.searchParams.get('subject')).toContain('XV años');
    expect(url.searchParams.get('subject')).toContain('2026-08-15');
    const body = url.searchParams.get('body') ?? '';
    expect(body).toContain('Nombre: Juan');
    expect(body).toContain('Ciudad: Tultitlán');
    expect(body).toContain('Queremos contratar al grupo.');
  });

  it('falls back to "consulta" / "fecha por confirmar" when empty', () => {
    const href = buildMailto({
      name: 'A',
      event: '',
      date: '',
      city: 'B',
      message: 'C',
    });
    const subject = new URL(href).searchParams.get('subject') ?? '';
    expect(subject).toContain('consulta');
    expect(subject).toContain('fecha por confirmar');
  });
});
