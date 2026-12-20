import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' keeps asset links relative, so the site works on any host or sub-folder
export default defineConfig({ base: './', plugins: [react()] })
