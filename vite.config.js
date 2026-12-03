import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  resolve: {
    alias: [
      // Preserve existing imports while exposing the Typeicons export.
      { find: /^react-icons$/, replacement: new URL('./src/compat/react-icons.js', import.meta.url).pathname },
    ],
  },
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [react(), tailwindcss()],
})
