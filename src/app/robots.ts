import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin', '/collector', '/api/'],
      },
    ],
    sitemap: 'https://www.sangamdiagnostics.com/sitemap.xml',
  };
}
