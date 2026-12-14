import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const meta = JSON.parse(fs.readFileSync(path.join(root, 'src', 'seo', 'pages.json'), 'utf8'));
export const site = meta.site;
export const personId = `${site}/#person`;
export const linkedIn = 'https://www.linkedin.com/in/naresh-pentapati-89ab621b/';

export const escapeHtml = value => String(value).replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[character]));

export const person = {
  '@type': 'Person',
  '@id': personId,
  name: 'Naresh Pentapati',
  url: `${site}/`,
  sameAs: [linkedIn],
  description: 'UX and product leader working across product discovery, UX design and frontend development.',
  knowsAbout: ['UX design', 'Product management', 'Design leadership', 'Artificial intelligence', 'Enterprise software design', 'Consulting'],
  homeLocation: { '@type': 'Place', address: { '@type': 'PostalAddress', addressLocality: 'Hyderabad', addressCountry: 'IN' } }
};

export const breadcrumbs = items => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, url], index) => ({ '@type': 'ListItem', position: index + 1, name, item: url }))
});

const jsonScript = value => `<script type="application/ld+json">${JSON.stringify(value).replace(/</g, '\\u003c')}<\/script>`;

// Every per-page head tag in one place, shared by the article pages and the prerendered app pages.
export function headTags({ title, description, canonical, type = 'website', image, imageAlt, article = null, noindex = false, jsonLd = [] }) {
  const img = image || site + meta.defaultImage;
  const alt = imageAlt || meta.defaultImageAlt;
  const e = escapeHtml;
  const articleTags = article
    ? `<meta property="article:published_time" content="${article.date}"><meta property="article:modified_time" content="${article.date}"><meta property="article:author" content="${e(article.author)}">${article.topics.map(topic => `<meta property="article:tag" content="${e(topic)}">`).join('')}`
    : '';
  return [
    `<title>${e(title)}</title>`,
    `<meta name="description" content="${e(description)}">`,
    noindex ? '<meta name="robots" content="noindex, follow">' : '<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">',
    canonical ? `<link rel="canonical" href="${e(canonical)}">` : '',
    `<meta property="og:type" content="${type}">`,
    `<meta property="og:site_name" content="${e(meta.siteName)}">`,
    '<meta property="og:locale" content="en_US">',
    `<meta property="og:title" content="${e(title)}">`,
    `<meta property="og:description" content="${e(description)}">`,
    canonical ? `<meta property="og:url" content="${e(canonical)}">` : '',
    `<meta property="og:image" content="${e(img)}">`,
    `<meta property="og:image:alt" content="${e(alt)}">`,
    articleTags,
    '<meta name="twitter:card" content="summary_large_image">',
    `<meta name="twitter:title" content="${e(title)}">`,
    `<meta name="twitter:description" content="${e(description)}">`,
    `<meta name="twitter:image" content="${e(img)}">`,
    `<meta name="twitter:image:alt" content="${e(alt)}">`,
    `<link rel="alternate" type="application/rss+xml" title="Articles by Naresh Pentapati" href="${site}/rss.xml">`,
    ...jsonLd.map(jsonScript)
  ].filter(Boolean).join('\n');
}
