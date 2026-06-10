import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Hero } from '@/components/Hero';
import { band } from '@/data/band';

describe('Hero', () => {
  it('renders band name as heading and tagline', () => {
    render(<Hero />);
    expect(screen.getByRole('heading', { level: 1, name: band.name })).toBeInTheDocument();
    expect(screen.getByText(/Norteño desde Tultitlán/)).toBeInTheDocument();
  });

  it('exposes a "Ver videos" CTA that points to the videos anchor', () => {
    render(<Hero />);
    const cta = screen.getByRole('link', { name: /ver videos/i });
    expect(cta).toHaveAttribute('href', '#videos');
  });

  it('exposes a YouTube CTA that opens the band channel in a new tab', () => {
    render(<Hero />);
    const yt = screen.getByRole('link', { name: /suscríbete en youtube/i });
    expect(yt).toHaveAttribute('href', band.social.youtube);
    expect(yt).toHaveAttribute('target', '_blank');
    expect(yt).toHaveAttribute('rel', expect.stringContaining('noopener'));
  });
});
