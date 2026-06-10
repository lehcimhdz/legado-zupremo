import { ArrowUpRight } from 'lucide-react';
import { VideoCard } from '@/components/VideoCard';
import { band } from '@/data/band';
import { videos } from '@/data/videos';

export function VideosSection() {
  return (
    <section id="videos" className="bg-ink px-6 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.4em] text-brass">Videos</p>
            <h2 className="mt-3 font-display text-3xl text-bone sm:text-4xl md:text-5xl">
              Lo último en el canal
            </h2>
            <p className="mt-3 max-w-xl text-bone-200/80">
              Huapango, popurrís y sesiones en vivo. Da click en cualquiera para verlo en YouTube.
            </p>
          </div>
          <a
            href={band.social.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start rounded-full border border-brass/60 px-5 py-2 text-sm font-medium text-bone transition hover:border-brass hover:bg-brass/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brass sm:self-end"
          >
            Ver canal
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {videos.map((video) => (
            <li key={video.id}>
              <VideoCard video={video} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
