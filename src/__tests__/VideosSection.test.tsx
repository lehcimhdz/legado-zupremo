import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { VideosSection } from '@/components/VideosSection';
import { videos, watchUrl } from '@/data/videos';

const escapeRegex = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

describe('VideosSection', () => {
  it('renders one card per video with its title and a play button', () => {
    render(<VideosSection />);
    for (const v of videos) {
      expect(
        screen.getByRole('button', {
          name: new RegExp(`reproducir.*${escapeRegex(v.title)}`, 'i'),
        }),
      ).toBeInTheDocument();
    }
  });

  it('each card exposes a "Ver en YouTube" link to the canonical watch URL', () => {
    render(<VideosSection />);
    const links = screen.getAllByRole('link', { name: /ver en youtube/i });
    expect(links.length).toBe(videos.length);
    const hrefs = links.map((l) => l.getAttribute('href'));
    for (const v of videos) {
      expect(hrefs).toContain(watchUrl(v.id));
    }
    for (const l of links) {
      expect(l).toHaveAttribute('target', '_blank');
    }
  });

  it('uses lazy-loaded YouTube thumbnails before the user clicks play', () => {
    render(<VideosSection />);
    const imgs = screen.getAllByRole('img');
    expect(imgs.length).toBe(videos.length);
    for (const img of imgs) {
      expect(img).toHaveAttribute('loading', 'lazy');
      expect(img.getAttribute('src')).toMatch(/i\.ytimg\.com\/vi\/[\w-]+\/hqdefault\.jpg/);
    }
  });

  it('clicking play swaps the thumbnail for a youtube-nocookie iframe', async () => {
    render(<VideosSection />);
    const user = userEvent.setup();
    const first = videos[0];
    const btn = screen.getByRole('button', {
      name: new RegExp(`reproducir.*${escapeRegex(first.title)}`, 'i'),
    });
    await user.click(btn);
    const iframe = document.querySelector(`iframe[title="${first.title}"]`);
    expect(iframe).not.toBeNull();
    expect(iframe?.getAttribute('src')).toContain('youtube-nocookie.com/embed/');
    expect(iframe?.getAttribute('src')).toContain(first.id);
  });
});
