import { useState, type FormEvent } from 'react';
import { Mail } from 'lucide-react';
import { band } from '@/data/band';
import { buildMailto, type FormState } from '@/lib/mailto';

const empty: FormState = { name: '', event: '', date: '', city: '', message: '' };

export function Booking() {
  const [form, setForm] = useState<FormState>(empty);

  const update =
    (key: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    window.location.href = buildMailto(form);
  };

  const inputClasses =
    'block w-full rounded-md border border-brass/30 bg-ink/70 px-3 py-2 text-sm text-bone placeholder:text-bone-200/40 focus:border-brass focus:outline-none focus:ring-1 focus:ring-brass';

  return (
    <section id="booking" className="bg-ink px-6 py-24 sm:py-28">
      <div className="mx-auto max-w-3xl">
        <div className="text-center">
          <p className="text-xs font-medium uppercase tracking-[0.4em] text-brass">Booking</p>
          <h2 className="mt-3 font-display text-3xl text-bone sm:text-4xl md:text-5xl">
            Llévate al grupo a tu evento
          </h2>
          <p className="mt-4 text-pretty text-bone-200/80">
            Cuéntanos los detalles y abriremos un correo con tu información ya prellenada.
          </p>
        </div>

        <form onSubmit={onSubmit} className="mt-10 grid gap-4 sm:grid-cols-2">
          <label className="sm:col-span-1">
            <span className="mb-1 block text-xs uppercase tracking-wider text-brass">Nombre</span>
            <input
              type="text"
              required
              autoComplete="name"
              value={form.name}
              onChange={update('name')}
              className={inputClasses}
              placeholder="Tu nombre"
            />
          </label>
          <label className="sm:col-span-1">
            <span className="mb-1 block text-xs uppercase tracking-wider text-brass">
              Tipo de evento
            </span>
            <input
              type="text"
              required
              value={form.event}
              onChange={update('event')}
              className={inputClasses}
              placeholder="Boda, XV años, fiesta patronal…"
            />
          </label>
          <label className="sm:col-span-1">
            <span className="mb-1 block text-xs uppercase tracking-wider text-brass">
              Fecha tentativa
            </span>
            <input
              type="date"
              value={form.date}
              onChange={update('date')}
              className={inputClasses}
            />
          </label>
          <label className="sm:col-span-1">
            <span className="mb-1 block text-xs uppercase tracking-wider text-brass">Ciudad</span>
            <input
              type="text"
              required
              value={form.city}
              onChange={update('city')}
              className={inputClasses}
              placeholder="Ciudad o municipio"
            />
          </label>
          <label className="sm:col-span-2">
            <span className="mb-1 block text-xs uppercase tracking-wider text-brass">Mensaje</span>
            <textarea
              rows={5}
              required
              value={form.message}
              onChange={update('message')}
              className={inputClasses}
              placeholder="Cuéntanos del evento, horario, duración deseada, etc."
            />
          </label>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-brass px-7 py-3 text-sm font-semibold uppercase tracking-wider text-ink transition hover:bg-brass-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brass sm:col-span-2"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            Enviar correo
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-bone-200/60">
          También puedes escribirnos directamente a{' '}
          <a className="text-brass hover:underline" href={`mailto:${band.bookingEmail}`}>
            {band.bookingEmail}
          </a>
          .
        </p>
      </div>
    </section>
  );
}
