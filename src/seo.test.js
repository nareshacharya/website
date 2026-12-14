import fs from 'fs';
import path from 'path';
import seo from './seo/pages.json';
import articles from './generated/blogs.json';

const read = file => fs.readFileSync(path.join(__dirname, '..', file), 'utf8');

test('every project route in the app has page metadata for the prerender step', () => {
  const routes = [...read('src/App.js').matchAll(/path="\/portfolio\/([a-z-]+)"/g)].map(match => match[1]);
  expect(routes.length).toBeGreaterThan(0);
  expect(Object.keys(seo.projects).sort()).toEqual(routes.sort());
});

test('canonical host is the www site and no page metadata names an employer', () => {
  expect(seo.site).toBe('https://www.nareshpentapati.in');
  expect(JSON.stringify(seo)).not.toMatch(/photon|hesso|shru/i);
});

test('robots.txt allows crawlers and points to the sitemap', () => {
  const robots = read('public/robots.txt');
  expect(robots).not.toMatch(/^Disallow:\s*\S/m);
  expect(robots).toContain('Sitemap: https://www.nareshpentapati.in/sitemap.xml');
  for (const bot of ['Googlebot', 'Bingbot', 'GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'PerplexityBot', 'Google-Extended', 'Applebot', 'CCBot']) {
    expect(robots).toContain('User-agent: ' + bot);
  }
});

test('generated discovery files list every published article', () => {
  const sitemap = read('public/sitemap.xml');
  const llms = read('public/llms.txt');
  const rss = read('public/rss.xml');
  for (const article of articles) {
    const url = seo.site + '/blogs/' + article.slug;
    expect(sitemap).toContain('<loc>' + url + '</loc><lastmod>' + article.date + '</lastmod>');
    expect(llms).toContain(url);
    expect(rss).toContain(url);
    expect(fs.existsSync(path.join(__dirname, '..', 'public', 'blogs', article.slug, 'index.html'))).toBe(true);
  }
});
