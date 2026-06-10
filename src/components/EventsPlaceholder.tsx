import { CalendarClock } from 'lucide-react';
import { events } from '@/data/events';

export function EventsPlaceholder() {
  if (events.length > 0) {
    return (
      <section id="eventos" className="bg-leather-800 px-6 py-24 sm:py-28">
        <div className="mx-auto max-w-5xl">
          <h2 className="font-display text-3xl text-bone sm:text-4xl md:text-5xl">
            Próximas fechas
          </h2>
          <ul className="mt-8 divide-y divide-brass/15">
            {events.map((event) => (
              <li
                key={`${event.date}-${event.venue}`}
                className="flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="text-sm uppercase tracking-wider text-brass">{event.date}</p>
                  <p className="font-display text-xl text-bone">{event.venue}</p>
                  <p className="text-sm text-bone-200/80">{event.city}</p>
                </div>
                {event.ticketUrl && (
                  <a
                    href={event.ticketUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-brass px-5 py-2 text-sm font-semibold text-ink hover:bg-brass-400"
                  >
                    Boletos
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>
    );
  }

  return (
    <section id="eventos" className="bg-leather-800 px-6 py-24 sm:py-28">
      <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full border border-brass/40 bg-ink/60 text-brass">
          <CalendarClock className="h-6 w-6" aria-hidden="true" />
        </span>
        <p className="mt-6 text-xs font-medium uppercase tracking-[0.4em] text-brass">
          Próximas fechas
        </p>
        <h2 className="mt-3 font-display text-3xl text-bone sm:text-4xl md:text-5xl">
          Aún no hay fechas publicadas
        </h2>
        <p className="mt-4 max-w-xl text-pretty text-bone-200/80">
          Estamos acomodando agenda. Si quieres reservar al grupo para tu evento, escríbenos y te
          respondemos personalmente.
        </p>
        <a
          href="#booking"
          className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-brass px-7 py-3 text-sm font-semibold uppercase tracking-wider text-ink transition hover:bg-brass-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brass"
        >
          Solicitar booking
        </a>
      </div>
    </section>
  );
}
