import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Using relative base './' so assets resolve cleanly on both
// https://<username>.github.io/<repo-name>/ and custom domains.
export default defineConfig({
  plugins: [react()],
  base: './',
})
