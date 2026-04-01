import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: "/toeic-app2/", // 必須與您的 GitHub 儲存庫名稱一致
  plugins: [react(), tailwindcss()],
})
