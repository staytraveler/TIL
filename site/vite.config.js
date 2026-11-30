import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// TIL 글(md)은 site/ 바깥(저장소 루트의 26xx 폴더)에 있으므로 상위 폴더 접근을 허용한다.
export default defineConfig({
  plugins: [react()],
  base: './',
  server: {
    host: '127.0.0.1',
    port: 5173,
    fs: { allow: ['..'] },
  },
})
