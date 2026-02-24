import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  base: '/Portfolio/', // ensure asset URLs include the repo name when deployed to GitHub Pages
  plugins: [react()],
})
