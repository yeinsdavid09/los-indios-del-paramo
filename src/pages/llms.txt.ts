// Plain-text summary of the group for AI assistants (https://llmstxt.org), built
// from the CMS so it never goes stale. It complements the HTML and JSON-LD.
import type { APIRoute } from 'astro';
import { getEntry } from 'astro:content';
import { defaultLocale, homePath, localeNames, locales } from '@/i18n/config';
import { useTranslations } from '@/i18n/ui';

export const GET: APIRoute = async ({ site }) => {
  const entry = await getEntry('settings', `${defaultLocale}/general`);
  if (!entry) throw new Error(`Missing src/content/settings/${defaultLocale}/general.yaml`);

  const home = await getEntry('pages', `${defaultLocale}/home`);
  if (!home) throw new Error(`Missing src/content/pages/${defaultLocale}/home.yaml`);

  const { data } = entry;
  const { quienes, escuchanos, ficha } = home.data;
  const ui = useTranslations(defaultLocale);
  const absolute = (path: string) => (site ? new URL(path, site).href : path);

  const contact = [
    `- WhatsApp: ${data.whatsapp}`,
    data.email && `- Email: ${data.email}`,
    data.direccion && `- ${ui.address}: ${data.direccion}`,
    ...(data.redes ?? []).map((red) => `- ${red.red}${red.etiqueta ? ` (${red.etiqueta})` : ''}: ${red.url}`),
  ].filter(Boolean);
  const hours = (data.horarios ?? []).map((horario) => `- ${horario.dias}: ${horario.horas}`);
  const formats = ficha.formatos.map((formato) => `- ${formato.nombre}: ${formato.duracion}`);
  const members = home.data.integrantes.lista.map((member) => `- ${member.nombre}: ${member.rol}`);
  const pages = locales.map((locale) => `- [${data.nombre} (${localeNames[locale]})](${absolute(homePath(locale))})`);

  const text = [
    `# ${data.nombre}`,
    `> ${data.descripcion}`,
    `## ${quienes.titulo}\n\n${quienes.parrafos.join('\n\n')}`,
    `## ${home.data.integrantes.titulo}\n\n${members.join('\n')}`,
    `## ${escuchanos.titulo}\n\n- ${escuchanos.cancion} (Spotify): ${escuchanos.spotify_url}\n- ${escuchanos.cancion} (YouTube): ${escuchanos.youtube_url}`,
    `## ${ui.formats}\n\n${formats.join('\n')}`,
    `## ${ui.contact}\n\n${contact.join('\n')}`,
    hours.length > 0 && `## ${ui.hours}\n\n${hours.join('\n')}`,
    `## ${ui.pages}\n\n${pages.join('\n')}`,
  ]
    .filter(Boolean)
    .join('\n\n');

  return new Response(`${text}\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
