import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Hero } from '@/components/Hero';
import { band } from '@/data/band';

describe('Hero', () => {
  it('renders band name as heading and includes origin + founding year', () => {
    render(<Hero />);
    expect(
      screen.getByRole('heading', { level: 1, name: band.name }),
    ).toBeInTheDocument();
    expect(screen.getAllByText(/Tultitlán/).length).toBeGreaterThan(0);
    expect(screen.getByText(new RegExp(String(band.foundingYear)))).toBeInTheDocument();
  });

  it('exposes a "Ver videos" CTA that points to the videos anchor', () => {
    render(<Hero />);
    const cta = screen.getByRole('link', { name: /ver videos/i });
    expect(cta).toHaveAttribute('href', '#videos');
  });

  it('exposes a "Suscríbete" CTA that opens the YouTube channel in a new tab', () => {
    render(<Hero />);
    const yt = screen.getByRole('link', { name: /suscríbete/i });
    expect(yt).toHaveAttribute('href', band.social.youtube);
    expect(yt).toHaveAttribute('target', '_blank');
    expect(yt).toHaveAttribute('rel', expect.stringContaining('noopener'));
  });

  it('renders a stats strip with years and origin', () => {
    render(<Hero />);
    expect(screen.getAllByText(/años en escena/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Estado de México/i).length).toBeGreaterThan(0);
  });
});
