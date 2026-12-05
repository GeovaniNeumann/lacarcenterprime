import { useEffect } from 'react';
import { company } from '../data/siteData';
import { businessSchema, seo } from '../data/seoData';

interface SEOProps {
  title?: string;
  description?: string;
  url?: string;
  image?: string;
  noIndex?: boolean;
}

/** Atualiza a tag existente no <head> ou a cria, evitando duplicidade */
function upsert(selector: string, tag: 'meta' | 'link' | 'script', attributes: Record<string, string>): HTMLElement {
  let element = document.head.querySelector<HTMLElement>(selector);
  if (!element) {
    element = document.createElement(tag);
    document.head.appendChild(element);
  }
  for (const [name, value] of Object.entries(attributes)) element.setAttribute(name, value);
  return element;
}

const setName = (name: string, content: string) => upsert(`meta[name="${name}"]`, 'meta', { name, content });
const setProperty = (property: string, content: string) => upsert(`meta[property="${property}"]`, 'meta', { property, content });

/** Gerencia título, meta tags, canonical e dados estruturados. Não renderiza nada. */
export default function SEO({
  title = seo.title,
  description = seo.description,
  url = seo.url,
  image = seo.image,
  noIndex = false,
}: SEOProps) {
  useEffect(() => {
    document.title = title;

    setName('description', description);
    setName('robots', noIndex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large');
    upsert('link[rel="canonical"]', 'link', { rel: 'canonical', href: url });

    // Open Graph (WhatsApp, Facebook)
    setProperty('og:type', 'website');
    setProperty('og:locale', 'pt_BR');
    setProperty('og:site_name', company.name);
    setProperty('og:title', title);
    setProperty('og:description', description);
    setProperty('og:url', url);
    setProperty('og:image', image);
    setProperty('og:image:alt', seo.imageAlt);

    // Twitter / X
    setName('twitter:card', 'summary_large_image');
    setName('twitter:title', title);
    setName('twitter:description', description);
    setName('twitter:image', image);

    // JSON-LD
    const script = upsert('script#ld-business', 'script', { id: 'ld-business', type: 'application/ld+json' });
    script.textContent = JSON.stringify(businessSchema);
  }, [title, description, url, image, noIndex]);

  return null;
}