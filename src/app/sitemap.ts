import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.atasoyelektronik.com.tr';

  const routes = [
    '',
    '/kurumsal',
    '/hizmetler',
    '/referanslar',
    '/iletisim',
    '/teklif-al',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString(),
    changeFrequency: 'monthly' as const,
    priority: route === '' ? 1 : 0.8,
  }));

  return routes;
}
