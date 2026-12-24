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

/** Starts the two fonts every page uses early, before the stylesheet asks for them. */
function preloadFonts() {
  return {
    name: 'mh-preload-fonts',
    transformIndexHtml: {
      order: 'post',
      handler: (_html, { bundle }) =>
        Object.keys(bundle ?? {})
          .filter((file) => /(fraunces|inter)-latin-(opsz|wght)-normal.*\.woff2$/.test(file))
          .map((file) => ({
            tag: 'link',
            attrs: { rel: 'preload', as: 'font', type: 'font/woff2', href: `/${file}`, crossorigin: '' },
            injectTo: 'head',
          })),
    },
  };
}

/** Fills in the site address and writes sitemap.xml and robots.txt. */
function seoFiles(siteUrl, apiUrl) {
  let outDir;
  let isBuild;
  return {
    name: 'mh-seo',
    transformIndexHtml: (html) => html.replaceAll('%SITE_URL%', siteUrl),
    configResolved(config) {
      outDir = config.build.outDir;
      isBuild = config.command === 'build';
    },
    async closeBundle() {
      if (!isBuild) return;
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
    plugins: [react(), preloadFonts(), seoFiles(siteUrl, env.VITE_API_URL)],
    define: { __SITE_URL__: JSON.stringify(siteUrl) },
    server: { port: 5173 },
  };
});
