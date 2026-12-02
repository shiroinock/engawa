import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Tauri v2 sets TAURI_ENV_DEBUG to the string 'true' for debug builds; compare it explicitly.
const isDebug = process.env.TAURI_ENV_DEBUG === 'true'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  clearScreen: false,
  server: {
    port: 5173,
    strictPort: true,
  },
  envPrefix: ['VITE_', 'TAURI_ENV_'],
  build: {
    target: ['es2021', 'chrome100', 'safari13'],
    minify: isDebug ? false : 'oxc',
    sourcemap: isDebug,
    chunkSizeWarningLimit: 800,
  },
})
