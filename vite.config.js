import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/PF_P2_Portfolio_BSIT32E2_Gonzales_MatthewBenjamin/',
  plugins: [react()],
  build: {
    outDir: 'docs',
  },
})
