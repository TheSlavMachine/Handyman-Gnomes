// src/lib/seo.js
// Head tags and structured data, shared by the build-time prerender and the client.
import { BUSINESS_NAME, PHONE_HREF, SERVICE_CITIES, SITE_URL } from '@/config/business';

export function canonicalUrl(path) {
  return SITE_URL + (path === '/' ? '/' : path);
}

export function businessJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${SITE_URL}/#business`,
    name: BUSINESS_NAME,
    url: `${SITE_URL}/`,
    telephone: PHONE_HREF.replace('tel:', ''),
    description:
      'Licensed and insured appliance repair for refrigerators, washers, dryers, dishwashers, ovens, cooktops and microwaves across the Phoenix Valley.',
    address: { '@type': 'PostalAddress', addressRegion: 'AZ', addressCountry: 'US' },
    areaServed: SERVICE_CITIES.map((name) => ({ '@type': 'City', name: `${name}, AZ` })),
  };
}

export function serviceJsonLd(service) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.name,
    serviceType: service.name,
    url: canonicalUrl(`/${service.slug}`),
    provider: { '@id': `${SITE_URL}/#business` },
    areaServed: SERVICE_CITIES.map((name) => ({ '@type': 'City', name: `${name}, AZ` })),
  };
}

const escapeAttr = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const escapeJson = (obj) => JSON.stringify(obj).replace(/</g, '\\u003c');

// Everything that goes in <head> for a route, as an HTML string.
export function headTags(route, { service } = {}) {
  const url = canonicalUrl(route.path);
  const tags = [
    `<title>${escapeAttr(route.title)}</title>`,
    `<meta name="description" content="${escapeAttr(route.description)}" />`,
  ];
  if (route.noindex) {
    tags.push('<meta name="robots" content="noindex" />');
  } else {
    tags.push(
      `<link rel="canonical" href="${url}" />`,
      `<meta property="og:type" content="website" />`,
      `<meta property="og:site_name" content="${BUSINESS_NAME}" />`,
      `<meta property="og:title" content="${escapeAttr(route.title)}" />`,
      `<meta property="og:description" content="${escapeAttr(route.description)}" />`,
      `<meta property="og:url" content="${url}" />`,
      `<meta name="twitter:card" content="summary" />`,
      `<script type="application/ld+json">${escapeJson(businessJsonLd())}</script>`,
    );
    if (service) {
      tags.push(`<script type="application/ld+json">${escapeJson(serviceJsonLd(service))}</script>`);
    }
  }
  return tags.join('\n    ');
}
