import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import ReactMarkdown from 'react-markdown';
import matter from 'gray-matter';
import { site, meta, escapeHtml, person, personId, breadcrumbs, headTags } from './seo-lib.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const contentDir = path.join(root, 'content', 'blogs');
const publicDir = path.join(root, 'public');
const outputDir = path.join(publicDir, 'blogs');
const generatedDir = path.join(root, 'src', 'generated');
const xml = escapeHtml;
const formatDate = value => value instanceof Date ? value.toISOString().slice(0, 10) : String(value);
const markdownComponents = {
  a: ({ href, children }) => React.createElement('a', /^https:\/\//.test(href || '') ? { href, target: '_blank', rel: 'noopener noreferrer' } : { href }, children),
};

const articles = [];
for (const file of fs.readdirSync(contentDir).filter(name => name.endsWith('.md') && name !== 'README.md').sort()) {
  const slug = path.basename(file, '.md');
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) throw new Error(`Invalid blog slug: ${file}`);
  const { data, content } = matter(fs.readFileSync(path.join(contentDir, file), 'utf8'));
  if (data.draft !== false && data.draft !== true) throw new Error(`${file}: draft must be true or false`);
  if (data.draft) continue;
  for (const field of ['title', 'summary', 'author', 'date']) {
    if (!data[field]) throw new Error(`${file}: missing ${field}`);
  }
  const date = formatDate(data.date);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(`${date}T00:00:00Z`))) throw new Error(`${file}: invalid date`);
  if (date > new Date().toISOString().slice(0, 10)) throw new Error(`${file}: future publication date`);
  if (!Array.isArray(data.topics) || !data.topics.length || !data.topics.every(topic => typeof topic === 'string')) throw new Error(`${file}: topics must be a nonempty list`);
  if (!Array.isArray(data.sources) || !data.sources.every(source => typeof source === 'string')) throw new Error(`${file}: sources must be a list`);
  if (data.sources.some(source => !/^https:\/\//.test(source))) throw new Error(`${file}: source links must use https`);
  for (const field of ['model_launch_date', 'coverage_date']) {
    if (data[field] && !/^\d{4}-\d{2}-\d{2}$/.test(formatDate(data[field]))) throw new Error(`${file}: invalid ${field}`);
  }
  if (!content.trim()) throw new Error(`${file}: empty article`);
  articles.push({ slug, title: String(data.title), summary: String(data.summary), author: String(data.author), date, topics: data.topics, sources: data.sources, modelLaunchDate: data.model_launch_date ? formatDate(data.model_launch_date) : null, coverageDate: data.coverage_date ? formatDate(data.coverage_date) : null, body: content.trim() });
}
articles.sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));

fs.mkdirSync(generatedDir, { recursive: true });
fs.writeFileSync(path.join(generatedDir, 'blogs.json'), JSON.stringify(articles, null, 2) + '\n');
fs.rmSync(outputDir, { recursive: true, force: true });
fs.mkdirSync(outputDir, { recursive: true });

const page = ({ head, body }) => `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="icon" href="/favicon.ico">
${head}
<style>body{margin:0;background:#faf9f6;color:#242424;font:16px/1.7 Montserrat,Arial,sans-serif}header,footer{padding:1.25rem max(1.5rem,calc((100vw - 1100px)/2))}header{border-bottom:1px solid #ddd}footer{border-top:1px solid #ddd;margin-top:4rem}a{color:#775e28}header a{text-decoration:none;color:inherit;font-weight:700}nav{float:right}nav a{margin-left:1rem}main{max-width:850px;margin:5rem auto;padding:0 1.5rem;min-height:55vh}main a{overflow-wrap:anywhere}h1{font-size:clamp(2.4rem,6vw,4rem);line-height:1.15}h2{margin-top:2.5rem}article{border-top:1px solid #ddd;padding:1.5rem 0}.meta{color:#666;font-size:.9rem}.topics{color:#775e28}.body img{max-width:100%;height:auto}.body pre{overflow:auto;padding:1rem;background:#eee}@media(max-width:580px){main{margin:3rem auto}nav{float:none;display:block;margin-top:.5rem}nav a{margin:0 1rem 0 0}}</style>
</head><body><header><a href="/">Naresh Pentapati</a><nav><a href="/portfolio">Work</a><a href="/about">About</a><a href="/blogs">Articles</a><a href="/contact">Contact</a></nav></header><main>${body}</main><footer><a href="/">Naresh Pentapati</a> · <a href="/sitemap.xml">Sitemap</a> · <a href="/rss.xml">RSS</a></footer></body></html>`;


const render = markdown => renderToStaticMarkup(React.createElement(ReactMarkdown, { components: markdownComponents }, markdown));
for (const article of articles) article.html = render(article.body);
const absolutize = html => html.replace(/(href|src)="\/(?!\/)/g, `$1="${site}/`);
const newest = articles.length ? articles[0].date : new Date().toISOString().slice(0, 10);

const listing = articles.length
  ? articles.map(article => `<article><h2><a href="/blogs/${article.slug}">${escapeHtml(article.title)}</a></h2><p class="meta">${escapeHtml(article.date)} · <a href="/about">${escapeHtml(article.author)}</a></p><p>${escapeHtml(article.summary)}</p><p class="topics">${article.topics.map(escapeHtml).join(' · ')}</p></article>`).join('')
  : '<p>New writing is on its way. In the meantime, explore my work or get in touch.</p><p><a href="/portfolio">Explore my work</a> · <a href="/contact">Contact me</a></p>';
const blogsMeta = meta.pages['/blogs'];
fs.writeFileSync(path.join(outputDir, 'index.html'), page({
  head: headTags({
    title: blogsMeta.title, description: blogsMeta.description, canonical: `${site}/blogs`,
    jsonLd: [
      { '@context': 'https://schema.org', '@type': 'Blog', '@id': `${site}/blogs#blog`, name: 'Articles & Writing', url: `${site}/blogs`, description: blogsMeta.description, inLanguage: 'en', author: { '@id': personId }, publisher: { '@id': personId }, blogPost: articles.map(article => ({ '@type': 'BlogPosting', headline: article.title, url: `${site}/blogs/${article.slug}`, datePublished: article.date })) },
      { '@context': 'https://schema.org', ...person },
      breadcrumbs([['Home', `${site}/`], ['Articles & Writing', `${site}/blogs`]])
    ]
  }),
  body: `<h1>Articles & Writing</h1>${listing}`
}));

for (const article of articles) {
  const articleDir = path.join(outputDir, article.slug);
  fs.mkdirSync(articleDir, { recursive: true });
  const canonical = `${site}/blogs/${article.slug}`;
  const imageMatch = article.body.match(/!\[([^\]]*)\]\((\/images\/blog\/[^)]+)\)/);
  const image = imageMatch ? `${site}${imageMatch[2]}` : `${site}${meta.defaultImage}`;
  const imageAlt = imageMatch ? imageMatch[1] : meta.defaultImageAlt;
  const sources = article.sources.length ? `<section><h2>Sources</h2><ul>${article.sources.map(source => `<li><a href="${escapeHtml(source)}" rel="noopener noreferrer">${escapeHtml(source)}</a></li>`).join('')}</ul></section>` : '';
  const wordCount = article.body.split(/\s+/).filter(Boolean).length;
  fs.writeFileSync(path.join(articleDir, 'index.html'), page({
    head: headTags({
      title: `${article.title} | Naresh Pentapati`, description: article.summary, canonical, type: 'article', image, imageAlt, article,
      jsonLd: [
        { '@context': 'https://schema.org', '@type': 'BlogPosting', '@id': `${canonical}#article`, url: canonical, headline: article.title, description: article.summary, datePublished: article.date, dateModified: article.date, inLanguage: 'en', wordCount, keywords: article.topics.join(', '), image: [image], author: { '@type': 'Person', '@id': personId, name: article.author, url: `${site}/about`, sameAs: person.sameAs }, publisher: { '@id': personId }, mainEntityOfPage: { '@type': 'WebPage', '@id': canonical }, isPartOf: { '@type': 'Blog', '@id': `${site}/blogs#blog`, name: 'Articles & Writing', url: `${site}/blogs` } },
        breadcrumbs([['Home', `${site}/`], ['Articles & Writing', `${site}/blogs`], [article.title, canonical]])
      ]
    }),
    body: `<article><a href="/blogs">← All articles</a><h1>${escapeHtml(article.title)}</h1><p class="meta">Published ${escapeHtml(article.date)} · <a href="/about">${escapeHtml(article.author)}</a></p><p class="topics">${article.topics.map(escapeHtml).join(' · ')}</p>${article.modelLaunchDate ? `<p class="meta">Model launched ${escapeHtml(article.modelLaunchDate)}</p>` : ''}${article.coverageDate ? `<p class="meta">Information checked ${escapeHtml(article.coverageDate)}</p>` : ''}<div class="body">${article.html}</div>${sources}</article>`
  }));
}

// Sitemap with last-modified dates (article date for posts; the blog index and home follow the newest post).
const staticRoutes = ['/', '/portfolio', '/about', '/vision', '/contact', '/blogs'];
const lastmod = route => route === '/' || route === '/blogs' ? newest : meta.pages[route].lastmod;
const sitemapEntries = [
  ...staticRoutes.map(route => [route, lastmod(route)]),
  ...Object.entries(meta.projects).filter(([, project]) => project.listed).map(([slug]) => [`/portfolio/${slug}`, meta.pages['/portfolio'].lastmod]),
  ...articles.map(article => [`/blogs/${article.slug}`, article.date])
];
fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapEntries.map(([route, date]) => `  <url><loc>${site}${route === '/' ? '/' : route}</loc><lastmod>${date}</lastmod></url>`).join('\n')}\n</urlset>\n`);

// RSS 2.0 with full article HTML for readers and crawlers.
const cdata = value => `<![CDATA[${value.replaceAll(']]>', ']]]]><![CDATA[>')}]]>`;
fs.writeFileSync(path.join(publicDir, 'rss.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:dc="http://purl.org/dc/elements/1.1/"><channel><title>Articles by Naresh Pentapati</title><link>${site}/blogs</link><atom:link href="${site}/rss.xml" rel="self" type="application/rss+xml"/><description>Writing on product thinking, UX design and implementation.</description><language>en</language><lastBuildDate>${new Date(`${newest}T00:00:00Z`).toUTCString()}</lastBuildDate>${articles.map(article => `<item><title>${xml(article.title)}</title><link>${site}/blogs/${article.slug}</link><guid isPermaLink="true">${site}/blogs/${article.slug}</guid><dc:creator>${xml(article.author)}</dc:creator>${article.topics.map(topic => `<category>${xml(topic)}</category>`).join('')}<description>${xml(article.summary)}</description><content:encoded>${cdata(absolutize(article.html))}</content:encoded><pubDate>${new Date(`${article.date}T00:00:00Z`).toUTCString()}</pubDate></item>`).join('')}</channel></rss>\n`);

// llms.txt (index for AI tools) and llms-full.txt (all article text in Markdown).
const projectLines = Object.entries(meta.projects).filter(([, project]) => project.listed).map(([slug, project]) => `- [${project.title}](${site}/portfolio/${slug}): ${project.description}`);
fs.writeFileSync(path.join(publicDir, 'llms.txt'), `# Naresh Pentapati\n\n> ${meta.summary}\n\nSite: ${site}/\nLinkedIn: https://www.linkedin.com/in/naresh-pentapati-89ab621b/\n\n## Writing\n\n${articles.map(article => `- [${article.title}](${site}/blogs/${article.slug}): ${article.summary} (${article.date})`).join('\n')}\n\n## Work\n\n${projectLines.join('\n')}\n\n## Pages\n\n- [About](${site}/about): ${meta.pages['/about'].description}\n- [Work](${site}/portfolio): ${meta.pages['/portfolio'].description}\n- [Vision](${site}/vision): ${meta.pages['/vision'].description}\n- [Contact](${site}/contact): ${meta.pages['/contact'].description}\n\n## Optional\n\n- [RSS feed](${site}/rss.xml)\n- [Sitemap](${site}/sitemap.xml)\n- [Full text of all articles](${site}/llms-full.txt)\n`);
fs.writeFileSync(path.join(publicDir, 'llms-full.txt'), `# Naresh Pentapati: articles\n\n> ${meta.summary}\n\n${articles.map(article => `---\n\n# ${article.title}\n\nURL: ${site}/blogs/${article.slug}\nPublished: ${article.date}\nAuthor: ${article.author}\nTopics: ${article.topics.join(', ')}\nSummary: ${article.summary}\n\n${article.body}\n\n${article.sources.length ? `Sources:\n${article.sources.map(source => `- ${source}`).join('\n')}\n` : ''}`).join('\n')}\n`);
console.log(`Prepared ${articles.length} published article(s).`);
