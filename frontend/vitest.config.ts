// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
/// <reference types="vitest" />
import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/setupTests.ts'],
    exclude: ['tests/**', 'node_modules/**'],
    alias: {
      '@': path.resolve(__dirname, './src')
    }
  }
})
