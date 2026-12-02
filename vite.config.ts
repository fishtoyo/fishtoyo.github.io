import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'
import type { Plugin } from 'vite'

// 作品總覽只展示編號與名稱：打包時把 cases.json 的網址（多為公司 demo 連結）拿掉，
// 原始資料仍保留在 src/data/cases.json，只是不會出現在網站裡
const stripCaseUrls = (): Plugin => ({
  name: 'strip-case-urls',
  enforce: 'pre',
  transform(code, id) {
    if (!id.split('?')[0].endsWith('/src/data/cases.json')) return
    const list = JSON.parse(code) as Array<{ id: string; title: string; status?: string }>
    // 只留編號、名稱與狀態（status: "wip" 為進行中），網址不打包
    return { code: JSON.stringify(list.map(({ id, title, status }) => (status ? { id, title, status } : { id, title }))), map: null }
  },
})

// https://vite.dev/config/
export default defineConfig({
  base: '/', // 確保打包後資源從根目錄載入
  plugins: [stripCaseUrls(), react()],
  build: {
    rollupOptions: {
      // 多頁輸出：/ 直接導向履歷、/resume/ 為個人履歷、/resume/cases.html 為作品總覽
      input: {
        main: resolve(__dirname, 'index.html'),
        resume: resolve(__dirname, 'resume/index.html'),
        cases: resolve(__dirname, 'resume/cases.html'),
      },
    },
  },
})
