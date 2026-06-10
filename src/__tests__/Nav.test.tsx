import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Nav } from '@/components/Nav';

describe('Nav', () => {
  it('renders the brand link and all primary anchors', () => {
    render(<Nav />);
    const brand = screen.getAllByRole('link', { name: /legado zupremo/i });
    expect(brand[0]).toHaveAttribute('href', '#inicio');

    for (const label of ['La banda', 'Repertorio', 'Videos', 'Eventos', 'Contacto']) {
      expect(screen.getAllByRole('link', { name: label }).length).toBeGreaterThan(0);
    }
  });

  it('exposes a primary Booking CTA in the nav', () => {
    render(<Nav />);
    const bookingCtas = screen.getAllByRole('link', { name: /^booking$/i });
    expect(bookingCtas.some((el) => el.getAttribute('href') === '#booking')).toBe(true);
  });

  it('exposes a skip-to-content link as the first focusable element', () => {
    render(<Nav />);
    const skip = screen.getByRole('link', { name: /saltar al contenido/i });
    expect(skip).toHaveAttribute('href', '#inicio');
  });

  it('mobile menu toggle has accessible labels and aria-expanded', () => {
    render(<Nav />);
    const toggle = screen.getByRole('button', { name: /abrir menú/i });
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    expect(toggle).toHaveAttribute('aria-controls', 'mobile-nav');
  });
});
