import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection, type CollectionEntry } from 'astro:content';
import logoData from '../../assets/chat-brand.png?inline';
import sharp from 'sharp';
import { OG_HEIGHT, OG_WIDTH } from '../../lib/og-path';

export const getStaticPaths: GetStaticPaths = async () =>
  (await getCollection('docs', ({ data, id }) => !data.draft && id !== '404' && !id.endsWith('/404')))
    .map(entry => ({ params: { id: entry.id }, props: { entry } }));

// The renderer promises stable dimensions and local assets. A family available on Linux
// with Cyrillic glyphs is selected deliberately; never fetch fonts at build time.
const font = 'DejaVu Sans';
const logo = sharp(Buffer.from(logoData.slice(logoData.indexOf(',') + 1), 'base64')).resize(65, 65).png().toBuffer();

const background = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${OG_WIDTH}" height="${OG_HEIGHT}">
  <defs>
    <linearGradient id="bg" x2="1" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="#101c15"/><stop offset="1" stop-color="#203526"/></linearGradient>
    <pattern id="grid" width="36" height="36" patternUnits="userSpaceOnUse"><path d="M36 0H0V36" fill="none" stroke="#90c292" stroke-opacity=".14"/></pattern>
    <linearGradient id="mask"><stop stop-color="white" stop-opacity="0"/><stop offset="1" stop-color="white"/></linearGradient>
    <mask id="fade"><rect width="1200" height="630" fill="url(#mask)"/></mask>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect x="650" width="550" height="630" fill="url(#grid)" mask="url(#fade)"/>
  <circle cx="1160" cy="275" r="220" fill="none" stroke="#79ac73" stroke-opacity=".19"/>
  <circle cx="1160" cy="275" r="172" fill="none" stroke="#79ac73" stroke-opacity=".16"/>
  <circle cx="1160" cy="275" r="122" fill="none" stroke="#79ac73" stroke-opacity=".12"/>
  <rect x="68" y="46" width="1064" height="538" rx="24" fill="none" stroke="#507154" stroke-opacity=".72"/>
  <rect x="94" y="164" width="52" height="4" rx="2" fill="#9ad688"/>
  <path d="M94 514H1106" stroke="#507154"/>
</svg>`);

const escapeMarkup = (text: string) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const plain = (text: string) => text.replace(/<[^>]*>/g, '').replace(/\s+/gu, ' ').trim();

function paint(text: string, size: number, color: string, width: number, bold = false) {
  return sharp({ text: {
    text: `<span foreground="${color}">${escapeMarkup(text)}</span>`,
    font: `${font} ${bold ? 'Bold ' : ''}${size}`,
    width, wrap: 'word-char', rgba: true,
  } }).png().toBuffer({ resolveWithObject: true });
}

async function fit(text: string, size: number, min: number, height: number, color: string, width: number, bold = false) {
  for (let pt = size; pt >= min; pt -= 2) {
    const rendered = await paint(text, pt, color, width, bold);
    if (rendered.info.height <= height) return rendered;
  }
  // An uncommonly long future description should not collide with the card footer.
  const words = text.split(' ');
  while (words.length > 1) {
    words.pop();
    const rendered = await paint(words.join(' ') + '…', min, color, width, bold);
    if (rendered.info.height <= height) return rendered;
  }
  return paint(Array.from(text).slice(0, 40).join('') + '…', min, color, width, bold);
}

function sectionFor(id: string, ru: boolean) {
  const part = id.replace(/^ru\//, '').split('/')[0];
  const labels: Record<string, [string, string]> = {
    tutorials: ['TUTORIAL', 'УРОК'],
    reference: ['REFERENCE', 'СПРАВОЧНИК'],
    concepts: ['EXPLANATION', 'ОБЪЯСНЕНИЕ'],
    guides: ['HOW-TO GUIDE', 'РУКОВОДСТВО'],
    configuration: ['HOW-TO GUIDE', 'РУКОВОДСТВО'],
    install: ['HOW-TO GUIDE', 'РУКОВОДСТВО'],
  };
  return (labels[part] ?? ['PROJECT DOCUMENTATION', 'ДОКУМЕНТАЦИЯ ПРОЕКТА'])[ru ? 1 : 0];
}

export const GET: APIRoute = async ({ props }) => {
  const entry = props.entry as CollectionEntry<'docs'>;
  const ru = entry.id === 'ru' || entry.id.startsWith('ru/');
  const title = plain(entry.data.title);
  const description = plain(entry.data.description || '');
  const section = sectionFor(entry.id, ru);
  const [brand, headline, label, technology, mark] = await Promise.all([
    paint('ChatAdditions', 28, '#d9efd8', 450, true),
    fit(title, 62, 42, 193, '#f2faf1', 930, true),
    paint(section + (ru ? '   /   RU' : '   /   EN'), 21, '#b8e3b2', 560, true),
    paint('GOLDSRC   /   AMX MOD X', 18, '#b1cbb2', 410, true),
    logo,
  ]);
  const layers: sharp.OverlayOptions[] = [
    { input: mark, left: 94, top: 72 },
    { input: brand.data, left: 181, top: 91 },
    { input: headline.data, left: 94, top: 199 },
    { input: label.data, left: 94, top: 541 },
    { input: technology.data, left: 1106 - technology.info.width, top: 544 },
  ];
  if (description) {
    const detail = await fit(description, 28, 20, 84, '#b9cbb9', 926);
    layers.push({ input: detail.data, left: 96, top: Math.min(199 + headline.info.height + 28, 420) });
  }
  const bytes = await sharp(background).composite(layers).png({ compressionLevel: 9 }).toBuffer();
  return new Response(new Uint8Array(bytes), { headers: { 'Content-Type': 'image/png' } });
};
