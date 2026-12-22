import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import seoConfig from '../data/seo-pages.json';

type Breadcrumb = {
  name: string;
  path: string;
};

type SeoPage = {
  title: string;
  description: string;
  socialImage?: string;
  socialImageAlt?: string;
  breadcrumbs: Breadcrumb[];
  product?: {
    name: string;
    model: string;
    description: string;
    image: string;
    category: string;
  };
};

const siteUrl = seoConfig.siteUrl;
const pages = seoConfig.pages as Record<string, SeoPage>;

function setMeta(attribute: 'name' | 'property', key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(
    `meta[${attribute}="${key}"]`
  );
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.content = content;
}

function getStructuredData(page: SeoPage, canonicalUrl: string) {
  const organizationId = `${siteUrl}/#organization`;
  const graph: Record<string, unknown>[] = [
    {
      '@type': 'Organization',
      '@id': organizationId,
      name: seoConfig.siteName,
      url: `${siteUrl}/`,
      logo: {
        '@type': 'ImageObject',
        url: `${siteUrl}/fairshare_logo.svg`,
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      url: `${siteUrl}/`,
      name: seoConfig.siteName,
      inLanguage: 'en-NG',
      publisher: { '@id': organizationId },
    },
  ];

  if (page.breadcrumbs.length > 0) {
    const items = [
      { name: 'Home', path: '/' },
      ...page.breadcrumbs,
    ].map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${siteUrl}${item.path}`,
    }));

    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: items,
    });
  }

  if (page.product) {
    graph.push({
      '@type': 'Product',
      name: page.product.name,
      model: page.product.model,
      description: page.product.description,
      image: `${siteUrl}${page.product.image}`,
      category: page.product.category,
      brand: {
        '@type': 'Brand',
        name: seoConfig.siteName,
      },
      url: canonicalUrl,
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

export function Seo() {
  const { pathname } = useLocation();

  useEffect(() => {
    const normalizedPath = pathname.replace(/\/+$/, '') || '/';
    const page = pages[normalizedPath] || pages['/'];
    const canonicalUrl = `${siteUrl}${normalizedPath === '/' ? '/' : normalizedPath}`;
    const socialImage = `${siteUrl}${page.socialImage || seoConfig.defaultSocialImage}`;
    const socialImageAlt = page.socialImageAlt || seoConfig.defaultSocialImageAlt;

    document.documentElement.lang = 'en-NG';
    document.title = page.title;

    setMeta('name', 'description', page.description);
    setMeta('property', 'og:type', 'website');
    setMeta('property', 'og:site_name', seoConfig.siteName);
    setMeta('property', 'og:title', page.title);
    setMeta('property', 'og:description', page.description);
    setMeta('property', 'og:url', canonicalUrl);
    setMeta('property', 'og:image', socialImage);
    setMeta('property', 'og:image:alt', socialImageAlt);
    setMeta('property', 'og:image:type', 'image/jpeg');
    setMeta('property', 'og:locale', 'en_NG');
    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', page.title);
    setMeta('name', 'twitter:description', page.description);
    setMeta('name', 'twitter:image', socialImage);
    setMeta('name', 'twitter:image:alt', socialImageAlt);

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    let structuredData = document.head.querySelector<HTMLScriptElement>(
      'script[data-fairshare-seo]'
    );
    if (!structuredData) {
      structuredData = document.createElement('script');
      structuredData.type = 'application/ld+json';
      structuredData.dataset.fairshareSeo = '';
      document.head.appendChild(structuredData);
    }
    structuredData.textContent = JSON.stringify(getStructuredData(page, canonicalUrl));
  }, [pathname]);

  return null;
}
