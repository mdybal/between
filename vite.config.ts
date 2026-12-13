import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import fs from 'fs'
import type { Plugin } from 'vite'

// Loads CampaignMap `.imagemap` exports as JSON modules. The embedded base64
// background (≈12 MB) is dropped: the site serves the map from /tiles instead.
function imagemap(): Plugin {
  return {
    name: 'imagemap',
    load(id) {
      if (!id.endsWith('.imagemap')) return null
      this.addWatchFile(id)
      const { format, version, map } = JSON.parse(fs.readFileSync(id, 'utf8'))
      const { sessions, pois, zones } = map
      return `export default ${JSON.stringify({ format, version, map: { sessions, pois, zones } })}`
    },
  }
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), imagemap()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
