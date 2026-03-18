import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/privacypolicy', '/kvkk'],
    },
    sitemap: 'https://www.atasoyelektronik.com.tr/sitemap.xml',
  };
}
