import { defineConfig } from 'vite'

import { tanstackStart } from '@tanstack/react-start/plugin/vite'

import viteReact from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const componentPageTrailingSlashPath = /^\/components\/.+\/$/

function isBarePath({ path }: { path: string }) {
  return !path.includes('?') && !componentPageTrailingSlashPath.test(path)
}

const config = defineConfig({
  resolve: { tsconfigPaths: true },
  plugins: [
    tailwindcss(),
    tanstackStart({
      prerender: {
        enabled: true,
        crawlLinks: true,
        autoSubfolderIndex: false,
        filter: isBarePath,
      },
    }),
    viteReact(),
  ],
})

export default config
