import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Booking } from '@/components/Booking';
import { band } from '@/data/band';

describe('Booking', () => {
  it('renders the section heading and direct-channels aside', () => {
    render(<Booking />);
    expect(
      screen.getByRole('heading', { level: 2, name: /llévate al grupo/i }),
    ).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: /escríbenos/i })).toBeInTheDocument();
  });

  it('exposes the booking email as a click-to-copy button', () => {
    render(<Booking />);
    const copyBtn = screen.getByRole('button', { name: new RegExp(band.bookingEmail) });
    expect(copyBtn).toBeInTheDocument();
  });

  it('renders the full booking form with all required fields', () => {
    render(<Booking />);
    expect(
      screen.getByRole('heading', { level: 3, name: /cuéntanos del evento/i }),
    ).toBeInTheDocument();
    for (const label of [/nombre/i, /tipo de evento/i, /ciudad/i, /mensaje/i]) {
      expect(screen.getByLabelText(label)).toBeRequired();
    }
    expect(screen.getByRole('button', { name: /enviar correo/i })).toBeInTheDocument();
  });
});
