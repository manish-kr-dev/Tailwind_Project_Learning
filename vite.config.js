import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
<<<<<<< HEAD
  plugins: 
    [react(),
     tailwindcss(),
    ],
=======
  plugins: [
    react(),
    tailwindcss()
  ],
>>>>>>> ae6a502289f6c605176536d9ffd73879dba6a20a
})
