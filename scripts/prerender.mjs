// Post-build step: writes a real HTML file for every route of the single-page app, with the rendered
// page content, unique title, description, canonical, Open Graph / Twitter tags and JSON-LD, so search
// engines and AI crawlers that do not run JavaScript still read the full page. The React app then
// takes over in the browser exactly as before. Also writes build/404.html for a true 404 status.
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { root, meta, site, person, personId, breadcrumbs, headTags } from './seo-lib.mjs';

const require = createRequire(import.meta.url);
const { JSDOM, ResourceLoader, VirtualConsole } = require('jsdom');
const buildDir = path.join(root, 'build');
const template = fs.readFileSync(path.join(buildDir, 'index.html'), 'utf8');
if (!template.includes('<div id="root"></div>')) throw new Error('build/index.html has no empty #root; was it already prerendered?');

class LocalLoader extends ResourceLoader {
  fetch(url) {
    const parsed = new URL(url);
    if (parsed.hostname !== 'localhost') return null;
    const file = path.join(buildDir, decodeURIComponent(parsed.pathname));
    return fs.existsSync(file) && fs.statSync(file).isFile() ? Promise.resolve(fs.readFileSync(file)) : null;
  }
}

async function snapshot(route) {
  const errors = [];
  const virtualConsole = new VirtualConsole();
  virtualConsole.on('jsdomError', error => errors.push(String(error.message).slice(0, 200)));
  const dom = new JSDOM(template, {
    url: `http://localhost${route}`, runScripts: 'dangerously', resources: new LocalLoader(), pretendToBeVisual: true, virtualConsole,
    beforeParse(window) {
      window.matchMedia = window.matchMedia || (query => ({ matches: false, media: query, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} }));
      window.IntersectionObserver = class { observe() {} unobserve() {} disconnect() {} takeRecords() { return []; } };
      window.ResizeObserver = class { observe() {} unobserve() {} disconnect() {} };
      window.scrollTo = () => {};
      window.TextEncoder = TextEncoder;
      window.TextDecoder = TextDecoder;
      window.structuredClone = globalThis.structuredClone;
    }
  });
  const rootElement = dom.window.document.getElementById('root');
  for (let waited = 0; waited < 15000 && !rootElement.children.length; waited += 100) await new Promise(resolve => setTimeout(resolve, 100));
  await new Promise(resolve => setTimeout(resolve, 500));
  const html = rootElement.innerHTML;
  const h1 = dom.window.document.querySelector('h1')?.textContent?.trim() || '';
  dom.window.close();
  if (errors.length) throw new Error(`${route}: script errors: ${errors.join(' | ')}`);
  if (!html || !h1 || html.length < 800) throw new Error(`${route}: prerender produced no usable content (h1="${h1}", ${html.length} bytes)`);
  // The header shows a live clock; do not freeze a build-time value into static HTML.
  return { html: html.replace(/\b\d{1,2}:\d{2}:\d{2}\b/g, '').replace(/\s{2,}/g, ' '), h1 };
}

const strip = html => html
  .replace(/<title>[\s\S]*?<\/title>/, '')
  .replace(/<meta name="(description|robots)"[^>]*>/g, '')
  .replace(/<meta (property="og:|name="twitter:)[^>]*>/g, '')
  .replace(/<link rel="canonical"[^>]*>/g, '')
  .replace(/<link rel="alternate" type="application\/rss\+xml"[^>]*>/g, '')
  .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g, '');

const home = `${site}/`;
const crumbs = (...items) => breadcrumbs([['Home', home], ...items]);
const routes = [];
const add = (route, entry) => routes.push({ route, canonical: route === '/' ? home : `${site}${route}`, ...entry });

add('/', { ...meta.pages['/'], jsonLd: () => [{ '@context': 'https://schema.org', '@graph': [person, { '@type': 'WebSite', '@id': `${site}/#website`, url: home, name: meta.siteName, description: meta.summary, inLanguage: 'en', publisher: { '@id': personId } }] }] });
add('/about', { ...meta.pages['/about'], jsonLd: page => [{ '@context': 'https://schema.org', '@type': 'ProfilePage', '@id': `${page.canonical}#page`, url: page.canonical, name: page.title, mainEntity: person }, crumbs(['About', page.canonical])] });
const listed = Object.entries(meta.projects).filter(([, project]) => project.listed);
add('/portfolio', { ...meta.pages['/portfolio'], jsonLd: page => [{ '@context': 'https://schema.org', '@type': 'CollectionPage', url: page.canonical, name: page.title, description: page.description, author: { '@id': personId }, mainEntity: { '@type': 'ItemList', itemListElement: listed.map(([slug, project], index) => ({ '@type': 'ListItem', position: index + 1, name: project.title, url: `${site}/portfolio/${slug}` })) } }, crumbs(['Work', page.canonical])] });
add('/vision', { ...meta.pages['/vision'], jsonLd: page => [{ '@context': 'https://schema.org', '@type': 'WebPage', url: page.canonical, name: page.title, description: page.description, author: { '@id': personId } }, crumbs(['Vision & Philosophy', page.canonical])] });
add('/contact', { ...meta.pages['/contact'], jsonLd: page => [{ '@context': 'https://schema.org', '@type': 'ContactPage', url: page.canonical, name: page.title, description: page.description, about: { '@id': personId } }, crumbs(['Contact', page.canonical])] });
for (const [slug, project] of Object.entries(meta.projects)) {
  add(`/portfolio/${slug}`, { title: `${project.title} | Naresh Pentapati`, description: project.description, jsonLd: (page, h1) => [{ '@context': 'https://schema.org', '@type': 'CreativeWork', url: page.canonical, name: h1 || project.title, description: project.description, author: { '@id': personId }, creator: { '@id': personId }, inLanguage: 'en' }, crumbs(['Work', `${site}/portfolio`], [project.title, page.canonical])] });
}

const write = (file, html) => { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, html); };
const compose = (head, content) => strip(template).replace(/<noscript>[\s\S]*?<\/noscript>/, '').replace('</head>', `${head}\n</head>`).replace('<div id="root"></div>', `<div id="root">${content}</div>`);

const pages = [];
for (const page of routes) {
  const { html, h1 } = await snapshot(page.route);
  const head = headTags({ title: page.title, description: page.description, canonical: page.canonical, jsonLd: page.jsonLd(page, h1) });
  pages.push({ route: page.route, file: page.route === '/' ? 'index.html' : `${page.route.slice(1)}/index.html`, output: compose(head, html) });
}
// A real not-found page: served with HTTP 404 for any URL that is not a known route (see vercel.json).
const missing = await snapshot('/__page-not-found');
const notFoundHead = headTags({ title: 'Page not found | Naresh Pentapati', description: 'This page does not exist. Return to the home page, work or articles.', canonical: '', noindex: true });
pages.push({ route: '404', file: '404.html', output: compose(notFoundHead, missing.html) });

for (const page of pages) write(path.join(buildDir, page.file), page.output);
console.log(`Prerendered ${pages.length} pages (${pages.length - 1} routes + 404.html).`);
