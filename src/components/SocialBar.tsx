import type { ComponentType, SVGProps } from 'react';
import {
  FacebookIcon,
  InstagramIcon,
  SpotifyIcon,
  TikTokIcon,
  YoutubeIcon,
} from '@/components/icons';
import { band } from '@/data/band';

type Props = {
  className?: string;
  size?: 'sm' | 'md';
};

type Entry = {
  href: string | null;
  label: string;
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
};

export function SocialBar({ className = '', size = 'md' }: Props) {
  const dim = size === 'sm' ? 'h-9 w-9' : 'h-11 w-11';
  const icon = size === 'sm' ? 'h-4 w-4' : 'h-5 w-5';

  const entries: Entry[] = [
    { href: band.social.youtube, label: 'Canal de YouTube de Legado Zupremo', Icon: YoutubeIcon },
    {
      href: band.social.facebook,
      label: 'Página de Facebook de Legado Zupremo',
      Icon: FacebookIcon,
    },
    { href: band.social.instagram, label: 'Instagram de Legado Zupremo', Icon: InstagramIcon },
    { href: band.social.tiktok, label: 'TikTok de Legado Zupremo', Icon: TikTokIcon },
    { href: band.social.spotify, label: 'Spotify de Legado Zupremo', Icon: SpotifyIcon },
  ];

  return (
    <ul className={`flex flex-wrap items-center gap-3 ${className}`}>
      {entries
        .filter((e): e is Entry & { href: string } => Boolean(e.href))
        .map(({ href, label, Icon }) => (
          <li key={label}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className={`${dim} inline-flex items-center justify-center rounded-full border border-brass/40 text-bone transition hover:border-brass hover:bg-brass hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass`}
            >
              <Icon className={icon} />
            </a>
          </li>
        ))}
    </ul>
  );
}
