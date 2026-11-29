
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  base: '/prangini-birthday-gift/',

  devtools: {
    apply: 'serve',
  },

  plugins: [react()],
})
