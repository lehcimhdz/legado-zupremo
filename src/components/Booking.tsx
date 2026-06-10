import { useState, type FormEvent } from 'react';
import { Check, Copy, Mail, MapPin } from 'lucide-react';
import { YoutubeIcon } from '@/components/icons';
import { band, whatsappUrl } from '@/data/band';
import { buildMailto, type FormState } from '@/lib/mailto';

const empty: FormState = { name: '', event: '', date: '', city: '', message: '' };

function WhatsAppIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.198.297-.767.967-.94 1.164-.173.198-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12.057 21.785h-.005a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.999-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884zm8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.47 3.488z" />
    </svg>
  );
}

export function Booking() {
  const [form, setForm] = useState<FormState>(empty);
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);

  const update =
    (key: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    window.location.href = buildMailto(form);
    setSent(true);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(band.bookingEmail);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable; ignore */
    }
  };

  const inputClasses =
    'block w-full rounded-md border border-brass/30 bg-ink/70 px-3 py-2 text-sm text-bone placeholder:text-bone-200/40 focus:border-brass-300 focus:outline-none focus:ring-2 focus:ring-brass-300/40';

  const wa = whatsappUrl(`Hola Legado Zupremo, los contacto por una posible fecha.`);

  return (
    <section
      id="booking"
      className="relative overflow-hidden border-t border-leather-700/40 bg-ink px-6 py-24 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(184,92,31,0.12),transparent_55%)]"
      />
      <div className="relative mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-eyebrow text-brass-300">
            Contrataciones
          </p>
          <h2 className="mt-3 font-display text-4xl tracking-wide text-bone sm:text-5xl md:text-6xl">
            Llévate al grupo a tu evento
          </h2>
          <p className="mt-4 text-pretty text-bone-200/80">
            Cuéntanos los detalles. Respondemos personalmente y armamos una propuesta a la medida.
          </p>
        </div>

        <div className="mt-14 grid gap-10 md:grid-cols-[1fr_1.2fr] md:gap-12">
          <aside className="rounded-2xl border border-brass/15 bg-leather-800/70 p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-eyebrow text-brass-300">
              Canales directos
            </p>
            <h3 className="mt-3 font-display text-3xl tracking-wide text-bone">
              ¿Prisa? Escríbenos
            </h3>
            <p className="mt-3 text-sm text-bone-200/80">
              Si prefieres no llenar el formulario, estos son los canales por los que respondemos
              más rápido.
            </p>

            <ul className="mt-6 space-y-3">
              {wa && (
                <li>
                  <a
                    href={wa}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-lg border border-brass/20 bg-ink/60 px-4 py-3 text-sm text-bone transition hover:border-brass-300 hover:bg-ink"
                  >
                    <WhatsAppIcon className="h-5 w-5 text-[#25D366]" />
                    <span className="flex-1">WhatsApp directo</span>
                    <span className="text-xs text-bone-200/60">Abrir</span>
                  </a>
                </li>
              )}
              <li>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="flex w-full items-center gap-3 rounded-lg border border-brass/20 bg-ink/60 px-4 py-3 text-left text-sm text-bone transition hover:border-brass-300 hover:bg-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass-300"
                >
                  <Mail className="h-5 w-5 text-brass-300" aria-hidden="true" />
                  <span className="flex-1 font-mono text-xs sm:text-sm">{band.bookingEmail}</span>
                  {copied ? (
                    <span className="flex items-center gap-1 text-xs font-semibold text-brass-300">
                      <Check className="h-3 w-3" aria-hidden="true" /> copiado
                    </span>
                  ) : (
                    <Copy className="h-4 w-4 text-bone-200/60" aria-label="Copiar correo" />
                  )}
                </button>
              </li>
              <li>
                <a
                  href={band.social.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-lg border border-brass/20 bg-ink/60 px-4 py-3 text-sm text-bone transition hover:border-brass-300 hover:bg-ink"
                >
                  <YoutubeIcon className="h-5 w-5 text-bone" />
                  <span className="flex-1">YouTube · @LegadoZupremo</span>
                  <span className="text-xs text-bone-200/60">Visitar</span>
                </a>
              </li>
            </ul>

            <div className="mt-6 flex items-center gap-2 rounded-lg border border-brass/15 bg-ink/40 px-3 py-2 text-xs text-bone-200/70">
              <MapPin className="h-4 w-4 text-brass-300" aria-hidden="true" />
              Basados en {band.originShort}. Disponibles para fechas en el centro del país.
            </div>
          </aside>

          {sent ? (
            <div className="flex flex-col items-start justify-center rounded-2xl border border-brass/20 bg-leather-800/70 p-8 sm:p-10">
              <span className="flex h-14 w-14 items-center justify-center rounded-full border border-brass/40 bg-ink/60 text-brass-300">
                <Check className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-display text-3xl tracking-wide text-bone">
                Abrimos tu correo
              </h3>
              <p className="mt-3 text-sm text-bone-200/80">
                Si tu cliente no abrió la ventana, escríbenos directamente a{' '}
                <a
                  href={`mailto:${band.bookingEmail}`}
                  className="text-brass-300 underline-offset-2 hover:underline"
                >
                  {band.bookingEmail}
                </a>
                . Te contestamos personalmente.
              </p>
              <button
                type="button"
                onClick={() => {
                  setForm(empty);
                  setSent(false);
                }}
                className="mt-6 inline-flex items-center gap-2 rounded-full border border-brass/40 px-5 py-2 text-xs font-bold uppercase tracking-[0.2em] text-bone transition hover:border-brass-300 hover:bg-brass/10"
              >
                Enviar otro mensaje
              </button>
            </div>
          ) : (
            <form
              onSubmit={onSubmit}
              className="rounded-2xl border border-brass/15 bg-leather-800/70 p-6 sm:p-8"
            >
              <p className="text-xs font-semibold uppercase tracking-eyebrow text-brass-300">
                Formulario
              </p>
              <h3 className="mt-3 font-display text-3xl tracking-wide text-bone">
                Cuéntanos del evento
              </h3>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <label className="sm:col-span-1">
                  <span className="mb-1 block text-[10px] uppercase tracking-[0.25em] text-brass-300">
                    Nombre
                  </span>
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
                  <span className="mb-1 block text-[10px] uppercase tracking-[0.25em] text-brass-300">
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
                  <span className="mb-1 block text-[10px] uppercase tracking-[0.25em] text-brass-300">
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
                  <span className="mb-1 block text-[10px] uppercase tracking-[0.25em] text-brass-300">
                    Ciudad
                  </span>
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
                  <span className="mb-1 block text-[10px] uppercase tracking-[0.25em] text-brass-300">
                    Mensaje
                  </span>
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
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-brass px-7 py-3 text-sm font-bold uppercase tracking-[0.2em] text-ink transition hover:bg-brass-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brass-300 sm:col-span-2"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Enviar correo
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
