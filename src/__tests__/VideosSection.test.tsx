import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { VideosSection } from '@/components/VideosSection';
import { videos, watchUrl } from '@/data/videos';

const escapeRegex = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

describe('VideosSection', () => {
  it('renders one card per video', () => {
    render(<VideosSection />);
    for (const v of videos) {
      expect(
        screen.getByRole('link', { name: new RegExp(escapeRegex(v.title)) }),
      ).toBeInTheDocument();
    }
  });

  it('links each card to the YouTube watch URL in a new tab', () => {
    render(<VideosSection />);
    const first = videos[0];
    const link = screen.getByRole('link', { name: new RegExp(escapeRegex(first.title)) });
    expect(link).toHaveAttribute('href', watchUrl(first.id));
    expect(link).toHaveAttribute('target', '_blank');
  });

  it('uses lazy-loaded YouTube thumbnails', () => {
    render(<VideosSection />);
    const imgs = screen.getAllByRole('img');
    expect(imgs.length).toBe(videos.length);
    for (const img of imgs) {
      expect(img).toHaveAttribute('loading', 'lazy');
      expect(img.getAttribute('src')).toMatch(/i\.ytimg\.com\/vi\/[\w-]+\/hqdefault\.jpg/);
    }
  });
});
