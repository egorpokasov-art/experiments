import { defineConfig, pluginSsg } from "minista"
import path from 'path'

export default defineConfig({
  base: '/experiments/',
  plugins: [pluginSsg()],
  build: {
    assetsInlineLimit: 0,
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src/'),
    }
  },
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: `@use "@/styles/helpers" as *;`
      }
    }
  }
})
