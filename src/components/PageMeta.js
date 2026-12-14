import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import articles from '../generated/blogs.json';
import seo from '../seo/pages.json';

const setMeta = (selector, attribute, value) => {
  const element = document.querySelector(selector);
  if (element) element.setAttribute(attribute, value);
};

export default function PageMeta() {
  const { pathname } = useLocation();

  useEffect(() => {
    const path = pathname === '/' ? '/' : pathname.replace(/\/$/, '');
    const article = path.startsWith('/blogs/') && articles.find(item => `/blogs/${item.slug}` === path);
    const project = path.startsWith('/portfolio/') && seo.projects[path.split('/')[2]];
    const page = seo.pages[path];
    const known = Boolean(article || project || page);
    const [title, description] = article ? [`${article.title} | Naresh Pentapati`, article.summary]
      : project ? [`${project.title} | Naresh Pentapati`, project.description]
      : page ? [page.title, page.description]
      : ['Page not found | Naresh Pentapati', seo.pages['/'].description];
    const url = `${seo.site}${path}`;
    document.title = title;
    setMeta('meta[name="description"]', 'content', description);
    setMeta('link[rel="canonical"]', 'href', url);
    setMeta('meta[property="og:title"]', 'content', title);
    setMeta('meta[property="og:description"]', 'content', description);
    setMeta('meta[property="og:url"]', 'content', url);
    setMeta('meta[name="twitter:title"]', 'content', title);
    setMeta('meta[name="twitter:description"]', 'content', description);
    setMeta('meta[name="robots"]', 'content', known ? 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' : 'noindex, follow');
  }, [pathname]);

  return null;
}
