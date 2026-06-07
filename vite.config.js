import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Change 'medfind' to your GitHub repository name
// e.g. if your repo is github.com/yourname/medfind → base: '/medfind/'
// If you use a custom domain or deploy to root → base: '/'
export default defineConfig({
  plugins: [react()],
  base: '/medfind/',
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
})
