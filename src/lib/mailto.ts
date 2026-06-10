import { band } from '@/data/band';

export type FormState = {
  name: string;
  event: string;
  date: string;
  city: string;
  message: string;
};

export function buildMailto({ name, event, date, city, message }: FormState): string {
  const subject = `Contratación — ${event || 'consulta'} (${date || 'fecha por confirmar'})`;
  const body = [
    `Nombre: ${name}`,
    `Tipo de evento: ${event}`,
    `Fecha tentativa: ${date}`,
    `Ciudad: ${city}`,
    '',
    'Mensaje:',
    message,
  ].join('\n');
  return `mailto:${band.bookingEmail}?subject=${encodeURIComponent(
    subject,
  )}&body=${encodeURIComponent(body)}`;
}
