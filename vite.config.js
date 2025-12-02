import { defineConfig } from 'vite'

export default defineConfig({
  server: {
    host: true,
    allowedHosts: ['.csb.app', '.codesandbox.io']
  }
})
