import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative assets let a future build be hosted beneath a GitHub Pages path.
export default defineConfig({ plugins: [react()], base: './' })
