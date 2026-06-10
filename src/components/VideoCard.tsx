import { useState } from 'react';
import { ExternalLink, Play } from 'lucide-react';
import { thumbnailUrl, watchUrl, type Video } from '@/data/videos';

type Props = { video: Video };

const formatViews = (n: number) => n.toLocaleString('es-MX') + (n === 1 ? ' vista' : ' vistas');

export function VideoCard({ video }: Props) {
  const [playing, setPlaying] = useState(false);

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-brass/20 bg-ink-800 transition hover:border-brass/60 hover:shadow-xl hover:shadow-black/40">
      <div className="relative aspect-video overflow-hidden bg-leather-800">
        {playing ? (
          <iframe
            className="absolute inset-0 h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            loading="lazy"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={`Reproducir "${video.title}"`}
            className="absolute inset-0 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass-300"
          >
            <img
              src={thumbnailUrl(video.id)}
              alt={`Miniatura del video "${video.title}"`}
              loading="lazy"
              width={480}
              height={360}
              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent"
            />
            <span
              aria-hidden="true"
              className="absolute bottom-2 right-2 rounded bg-black/80 px-2 py-0.5 text-xs font-medium text-bone"
            >
              {video.durationLabel}
            </span>
            <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brass text-ink shadow-lg shadow-black/40 transition duration-300 group-hover:scale-110 group-hover:bg-brass-300">
                <Play className="ml-0.5 h-7 w-7 fill-current" />
              </span>
            </span>
          </button>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="font-display text-xl tracking-wide text-bone group-hover:text-brass-300">
          {video.title}
        </h3>
        <p className="text-xs text-bone-200/70">
          {formatViews(video.views)} · {video.uploadedLabel}
        </p>
        <a
          href={watchUrl(video.id)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.2em] text-brass-300/80 transition hover:text-brass-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass-300"
        >
          Ver en YouTube
          <ExternalLink className="h-3 w-3" aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}
