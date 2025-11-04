import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],

  //配置路径别名
  resolve: {
    alias: {
      '@':path.resolve(__dirname,'src')
    },
  },
})
