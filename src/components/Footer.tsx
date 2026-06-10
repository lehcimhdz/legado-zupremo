import { SocialBar } from '@/components/SocialBar';
import { band } from '@/data/band';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-brass/15 bg-ink-900 px-6 py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="text-center sm:text-left">
          <p className="font-display text-xl text-brass">{band.name}</p>
          <p className="mt-1 text-sm text-bone-200/70">
            {band.originShort} · Desde {band.foundingYear}
          </p>
        </div>

        <SocialBar size="sm" />

        <p className="text-xs text-bone-200/60">
          © {year} {band.name}. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
