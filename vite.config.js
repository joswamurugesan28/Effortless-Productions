import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, '.', 'VITE_')
  return {
    base:
      command === 'build'
        ? env.VITE_BASE_PATH || '/Effortless-Productions/'
        : '/',
    plugins: [react()],
  }
})
