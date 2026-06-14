import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Booking } from '@/components/Booking';
import { band, BOOKING_MESSAGE } from '@/data/band';

describe('Booking', () => {
  it('renders the booking heading', () => {
    render(<Booking />);
    expect(
      screen.getByRole('heading', { level: 2, name: /llévate al grupo/i }),
    ).toBeInTheDocument();
  });

  it('exposes a single WhatsApp CTA pointing to wa.me with the booking message', () => {
    render(<Booking />);
    const cta = screen.getByRole('link', { name: /contactar por whatsapp/i });
    const href = cta.getAttribute('href') ?? '';
    expect(href.startsWith(`https://wa.me/${band.whatsappNumber}`)).toBe(true);
    expect(href).toContain(encodeURIComponent(BOOKING_MESSAGE));
    expect(cta).toHaveAttribute('target', '_blank');
    expect(cta).toHaveAttribute('rel', expect.stringContaining('noopener'));
  });

  it('does not render a contact form or email channel', () => {
    render(<Booking />);
    expect(screen.queryByRole('textbox')).toBeNull();
    expect(screen.queryByText(/mailto:/i)).toBeNull();
    expect(screen.queryByText(/@legadozupremo/i)).toBeNull();
  });
});
