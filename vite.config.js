import { defineConfig } from 'vite'

// A classic script keeps local file:// launches working without CORS or a server.
export default defineConfig({
  build: {
    lib: { entry: 'src/main.ts', name: 'Frontier', formats: ['iife'], fileName: () => 'frontier.js' },
    target: 'es2022',
    minify: 'esbuild',
    license: true
  }
})
