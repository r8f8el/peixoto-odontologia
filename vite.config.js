import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

function seoSiteUrlPlugin(rawSiteUrl) {
  const siteUrl = (rawSiteUrl || '').trim().replace(/\/+$/, '')

  return {
    name: 'seo-site-url',
    transformIndexHtml(html) {
      if (!siteUrl) return html

      const canonicalAndOgUrl = [
        `    <link rel="canonical" href="${siteUrl}/" />`,
        `    <meta property="og:url" content="${siteUrl}/" />`,
      ].join('\n')

      return html
        .replace(
          /(<meta property="og:image" content=")(\/[^"]+)(" \/>)/,
          `$1${siteUrl}$2$3`
        )
        .replace(
          /(<meta name="twitter:image" content=")(\/[^"]+)(" \/>)/,
          `$1${siteUrl}$2$3`
        )
        .replace(
          /(<meta property="og:type" content="website" \/>)/,
          `${canonicalAndOgUrl}\n$1`
        )
        .replace(
          /("@type": "Dentist",)/,
          `$1\n        "url": "${siteUrl}/",\n        "logo": "${siteUrl}/assets/logo.png",\n        "image": "${siteUrl}/assets/clinic-1.png",`
        )
    },
    generateBundle() {
      if (!siteUrl) return

      const today = new Date().toISOString().split('T')[0]
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${siteUrl}/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`,
      })

      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *
Allow: /
Disallow: /admin
Disallow: /admin/

Sitemap: ${siteUrl}/sitemap.xml
`,
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  return {
    plugins: [
      react(),
      tailwindcss(),
      seoSiteUrlPlugin(env.VITE_SITE_URL),
    ],
  }
})
