import { Play } from 'lucide-react';
import { thumbnailUrl, watchUrl, type Video } from '@/data/videos';

type Props = { video: Video };

const formatViews = (n: number) => n.toLocaleString('es-MX') + (n === 1 ? ' vista' : ' vistas');

export function VideoCard({ video }: Props) {
  return (
    <a
      href={watchUrl(video.id)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Ver "${video.title}" en YouTube`}
      className="group flex flex-col overflow-hidden rounded-xl border border-brass/20 bg-ink-800 transition hover:-translate-y-1 hover:border-brass/60 hover:shadow-xl hover:shadow-black/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
    >
      <div className="relative aspect-video overflow-hidden bg-leather-800">
        <img
          src={thumbnailUrl(video.id)}
          alt={`Miniatura del video "${video.title}"`}
          loading="lazy"
          width={480}
          height={360}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
        <span className="absolute bottom-2 right-2 rounded bg-black/80 px-2 py-0.5 text-xs font-medium text-bone">
          {video.durationLabel}
        </span>
        <span className="absolute inset-0 flex items-center justify-center opacity-0 transition group-hover:opacity-100">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brass text-ink shadow-lg">
            <Play className="h-6 w-6 fill-current" aria-hidden="true" />
          </span>
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="font-display text-lg leading-snug text-bone group-hover:text-brass">
          {video.title}
        </h3>
        <p className="mt-auto text-xs text-bone-200/80">
          {formatViews(video.views)} · {video.uploadedLabel}
        </p>
      </div>
    </a>
  );
}
