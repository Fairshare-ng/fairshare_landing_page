import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url));
const projectDirectory = path.resolve(scriptDirectory, '..');
const outputDirectory = path.join(projectDirectory, 'dist');
const seoConfig = JSON.parse(
  readFileSync(path.join(projectDirectory, 'src', 'data', 'seo-pages.json'), 'utf8')
);
const template = readFileSync(path.join(outputDirectory, 'index.html'), 'utf8');

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function structuredDataFor(page, canonicalUrl) {
  const organizationId = `${seoConfig.siteUrl}/#organization`;
  const graph = [
    {
      '@type': 'Organization',
      '@id': organizationId,
      name: seoConfig.siteName,
      url: `${seoConfig.siteUrl}/`,
      logo: {
        '@type': 'ImageObject',
        url: `${seoConfig.siteUrl}/fairshare_logo.svg`,
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${seoConfig.siteUrl}/#website`,
      url: `${seoConfig.siteUrl}/`,
      name: seoConfig.siteName,
      inLanguage: 'en-NG',
      publisher: { '@id': organizationId },
    },
  ];

  if (page.breadcrumbs.length > 0) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { name: 'Home', path: '/' },
        ...page.breadcrumbs,
      ].map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        item: `${seoConfig.siteUrl}${item.path}`,
      })),
    });
  }

  if (page.product) {
    graph.push({
      '@type': 'Product',
      name: page.product.name,
      model: page.product.model,
      description: page.product.description,
      image: `${seoConfig.siteUrl}${page.product.image}`,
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

function headFor(canonicalPath, page) {
  const canonicalUrl = `${seoConfig.siteUrl}${canonicalPath === '/' ? '/' : canonicalPath}`;
  const imagePath = page.socialImage || seoConfig.defaultSocialImage;
  const imageUrl = `${seoConfig.siteUrl}${imagePath}`;
  const imageAlt = page.socialImageAlt || seoConfig.defaultSocialImageAlt;
  const jsonLd = JSON.stringify(structuredDataFor(page, canonicalUrl)).replaceAll('<', '\\u003c');

  return [
    `    <title>${escapeHtml(page.title)}</title>`,
    `    <meta name="description" content="${escapeHtml(page.description)}" />`,
    `    <link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`,
    '    <meta property="og:type" content="website" />',
    `    <meta property="og:site_name" content="${escapeHtml(seoConfig.siteName)}" />`,
    `    <meta property="og:title" content="${escapeHtml(page.title)}" />`,
    `    <meta property="og:description" content="${escapeHtml(page.description)}" />`,
    `    <meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`,
    `    <meta property="og:image" content="${escapeHtml(imageUrl)}" />`,
    `    <meta property="og:image:alt" content="${escapeHtml(imageAlt)}" />`,
    '    <meta property="og:image:type" content="image/jpeg" />',
    '    <meta property="og:locale" content="en_NG" />',
    '    <meta name="twitter:card" content="summary_large_image" />',
    `    <meta name="twitter:title" content="${escapeHtml(page.title)}" />`,
    `    <meta name="twitter:description" content="${escapeHtml(page.description)}" />`,
    `    <meta name="twitter:image" content="${escapeHtml(imageUrl)}" />`,
    `    <meta name="twitter:image:alt" content="${escapeHtml(imageAlt)}" />`,
    `    <script type="application/ld+json" data-fairshare-seo>${jsonLd}</script>`,
  ].join('\n');
}

function renderPage(pathname, page, canonicalPath = pathname) {
  const startMarker = '    <!-- SEO_METADATA_START -->';
  const endMarker = '    <!-- SEO_METADATA_END -->';
  const start = template.indexOf(startMarker);
  const end = template.indexOf(endMarker);

  if (start === -1 || end === -1 || end < start) {
    throw new Error('SEO metadata markers are missing from index.html');
  }

  return (
    template.slice(0, start) +
    headFor(canonicalPath, page) +
    template.slice(end + endMarker.length)
  );
}

for (const [pathname, page] of Object.entries(seoConfig.pages)) {
  const html = renderPage(pathname, page);
  if (pathname === '/') {
    writeFileSync(path.join(outputDirectory, 'index.html'), html);
    continue;
  }

  const routeDirectory = path.join(
    outputDirectory,
    ...pathname.split('/').filter(Boolean)
  );
  mkdirSync(routeDirectory, { recursive: true });
  writeFileSync(path.join(routeDirectory, 'index.html'), html);
}

const solutionsDirectory = path.join(outputDirectory, 'solutions');
mkdirSync(solutionsDirectory, { recursive: true });
writeFileSync(
  path.join(solutionsDirectory, 'index.html'),
  renderPage('/solutions', seoConfig.pages['/solutions/landlords'], '/solutions/landlords')
);

const xmlEscape = (value) =>
  String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...Object.keys(seoConfig.pages).map(
    (pathname) =>
      `  <url><loc>${xmlEscape(`${seoConfig.siteUrl}${pathname === '/' ? '/' : pathname}`)}</loc></url>`
  ),
  '</urlset>',
].join('\n');
writeFileSync(path.join(outputDirectory, 'sitemap.xml'), `${sitemap}\n`);
