import { FacebookIcon, YoutubeIcon } from '@/components/icons';
import { band } from '@/data/band';

type Props = {
  className?: string;
  size?: 'sm' | 'md';
};

export function SocialBar({ className = '', size = 'md' }: Props) {
  const dim = size === 'sm' ? 'h-9 w-9' : 'h-11 w-11';
  const icon = size === 'sm' ? 'h-4 w-4' : 'h-5 w-5';

  return (
    <ul className={`flex items-center gap-3 ${className}`}>
      <li>
        <a
          href={band.social.youtube}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Canal de YouTube de Legado Zupremo"
          className={`${dim} inline-flex items-center justify-center rounded-full border border-brass/40 text-bone transition hover:border-cantina hover:bg-cantina hover:text-bone focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass`}
        >
          <YoutubeIcon className={icon} />
        </a>
      </li>
      <li>
        <a
          href={band.social.facebook}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Página de Facebook de Legado Zupremo"
          className={`${dim} inline-flex items-center justify-center rounded-full border border-brass/40 text-bone transition hover:border-brass hover:bg-brass hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass`}
        >
          <FacebookIcon className={icon} />
        </a>
      </li>
    </ul>
  );
}
