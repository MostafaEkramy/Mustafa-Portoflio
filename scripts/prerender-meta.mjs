import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const SITE_ORIGIN = 'https://mustafa-portoflio.vercel.app';
const DIST_DIR = join(process.cwd(), 'dist');

const ROUTES = [
  {
    path: 'cv',
    title: 'CV & Resume — Mustafa Ekramy',
    description:
      'Curriculum Vitae of Mustafa Ekramy — Education, technical skills, projects, achievements, and certifications.',
  },
  {
    path: 'projects',
    title: 'Projects — Mustafa Ekramy',
    description:
      'Explore web development, React, Firebase, and embedded Arduino projects built by Mustafa Ekramy.',
  },
  {
    path: 'achievements',
    title: 'Achievements & Certifications — Mustafa Ekramy',
    description:
      'Competitions, awards, and verified training certifications earned by Mustafa Ekramy.',
  },
  {
    path: 'contact',
    title: 'Contact — Mustafa Ekramy',
    description:
      'Get in touch with Mustafa Ekramy via the contact form, email, WhatsApp, or social links.',
  },
];

const baseHtml = readFileSync(join(DIST_DIR, 'index.html'), 'utf8');

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

for (const route of ROUTES) {
  const url = `${SITE_ORIGIN}/${route.path}`;
  const title = escapeHtml(route.title);
  const desc = escapeHtml(route.description);

  const html = baseHtml
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${title}</title>`)
    .replace(/<link rel="canonical" href="[^"]*"\s*\/>/, `<link rel="canonical" href="${url}" />`)
    .replace(/<meta name="description" content="[^"]*"\s*\/>/, `<meta name="description" content="${desc}" />`)
    .replace(/<meta property="og:url" content="[^"]*"\s*\/>/, `<meta property="og:url" content="${url}" />`)
    .replace(/<meta property="og:title" content="[^"]*"\s*\/>/, `<meta property="og:title" content="${title}" />`)
    .replace(/<meta property="og:description" content="[^"]*"\s*\/>/, `<meta property="og:description" content="${desc}" />`)
    .replace(/<meta name="twitter:url" content="[^"]*"\s*\/>/, `<meta name="twitter:url" content="${url}" />`)
    .replace(/<meta name="twitter:title" content="[^"]*"\s*\/>/, `<meta name="twitter:title" content="${title}" />`)
    .replace(/<meta name="twitter:description" content="[^"]*"\s*\/>/, `<meta name="twitter:description" content="${desc}" />`);

  const outDir = join(DIST_DIR, route.path);
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, 'index.html'), html, 'utf8');
}

console.log(`Prerendered route metadata HTML for: ${ROUTES.map((r) => `/${r.path}`).join(', ')}`);
