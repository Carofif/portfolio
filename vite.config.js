import { fileURLToPath, URL } from 'node:url'
import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'

function urlDuSite (siteUrl) {
  return {
    name: 'url-du-site',
    transformIndexHtml: {
      order: 'pre',
      handler (html) {
        // Sans URL publique, la canonical serait href="/" : Vite la lirait comme un fichier
        const sansCanonical = siteUrl ? html : html.replace(/^\s*<link rel="canonical"[^>]*>\r?\n/m, '')
        return sansCanonical.replaceAll('__SITE_URL__', siteUrl)
      }
    }
  }
}

export default defineConfig(({ mode }) => {
  const siteUrl = (loadEnv(mode, process.cwd(), '').SITE_URL || '').replace(/\/$/, '')

  return {
    plugins: [vue(), urlDuSite(siteUrl)],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url))
      }
    },
    css: {
      preprocessorOptions: {
        scss: {
          loadPaths: ['node_modules'],
          quietDeps: true
        }
      }
    },
    server: {
      port: 5173
    }
  }
})
