import { writeFile } from 'node:fs/promises';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { SERVICES } from './src/content/services.js';

const STATIC_PATHS = [
  '/',
  '/about',
  '/services',
  '/quote',
  '/contact',
  '/resources',
  '/faq',
  '/careers',
  '/privacy-policy',
  '/terms',
  '/accessibility',
];

/** Published article paths, when the API can be reached during the build. */
async function getArticlePaths(apiUrl) {
  if (!apiUrl) return [];
  try {
    const response = await fetch(`${apiUrl}/articles?limit=50`, {
      signal: AbortSignal.timeout(8000),
    });
    const { items } = await response.json();
    return items.map(({ slug }) => `/resources/${slug}`);
  } catch {
    console.warn('sitemap: the API did not answer, so articles are not listed.');
    return [];
  }
}

function sitemap(siteUrl, apiUrl) {
  let outDir;
  return {
    name: 'mh-sitemap',
    apply: 'build',
    configResolved(config) {
      outDir = config.build.outDir;
    },
    async closeBundle() {
      const robots = ['User-agent: *', 'Disallow: /admin'];
      if (siteUrl) {
        const paths = [
          ...STATIC_PATHS,
          ...SERVICES.map(({ slug }) => `/services/${slug}`),
          ...(await getArticlePaths(apiUrl)),
        ];
        const urls = paths.map((path) => `  <url><loc>${new URL(path, siteUrl).href}</loc></url>`);
        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;
        await writeFile(`${outDir}/sitemap.xml`, xml);
        robots.push('', `Sitemap: ${new URL('/sitemap.xml', siteUrl).href}`);
      } else {
        console.warn('sitemap: set VITE_SITE_URL to create sitemap.xml.');
      }
      await writeFile(`${outDir}/robots.txt`, `${robots.join('\n')}\n`);
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  // Vercel provides its production domain during builds. A custom domain can override it.
  const vercelUrl = env.VERCEL_PROJECT_PRODUCTION_URL;
  const siteUrl = env.VITE_SITE_URL || (vercelUrl ? `https://${vercelUrl}` : '');

  return {
    plugins: [react(), sitemap(siteUrl, env.VITE_API_URL)],
    define: { __SITE_URL__: JSON.stringify(siteUrl) },
    server: { port: 5173 },
  };
});
