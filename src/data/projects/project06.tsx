import type { ProjectItem } from '../projects';

// Pulsar 電競滑鼠網頁驅動程式：客戶專案（截圖為本機模擬連線狀態）
export const project06: ProjectItem = {
  id: 6,
  mode: 'case-study',
  category: 'client',
  coverImage: '/assets/works/06-cover.jpg',
  link: 'https://bbb.pulsar.gg/',
  caseStudyList: [
    { media: '/assets/works/06-1.jpg', desc: { en: 'Device dashboard', zh: '裝置首頁' } },
    { media: '/assets/works/06-2.jpg', desc: { en: 'Performance settings', zh: '效能設定' } },
    { media: '/assets/works/06-3.jpg', desc: { en: 'Button mapping', zh: '按鍵自訂' } },
    { media: '/assets/works/06-4.jpg', desc: { en: 'Dongle settings', zh: '接收器設定' } },
    { media: '/assets/works/06-5.jpg', desc: { en: 'Firmware update', zh: '韌體更新' } },
  ],
  caseStudyBg: 'linear-gradient(111.25deg, #082642 0%, #164E81 100%)',
  caseStudyRightBg: 'transparent',
  translations: {
    en: {
      title: 'Pulsar Web Configurator',
      desc: 'A browser-based configuration app for Pulsar gaming mice: tune DPI, polling rate, buttons and profiles, update firmware and pair dongles without installing anything. Live in 14 languages.',
      content: "Website：<span>bbb.pulsar.gg</span><br /><br /><strong>Talking to Hardware from the Browser:</strong><br />Uses the WebHID API to read and write settings on the mouse directly — DPI up to 6 stages with independent X/Y, 125–8000 Hz polling rate, lift-off distance, debounce time, Motion Sync, button mapping and 4 profiles — plus firmware updates and dongle pairing, all without a desktop app.<br /><br /><strong>Front-End Architecture I Designed:</strong><br />A Vue 3 + Vite + Pinia + Vue Router single-page app. I planned the page structure, state management and component breakdown, and integrated a JSON API from our back-end engineer for device models and firmware versions.<br /><br /><strong>Built with AI, Verified by Hand:</strong><br />AI coding agents wrote most of the code, including the USB protocol layer. I made the architecture and design decisions, reviewed the output and tested every setting on real hardware, shipping after 40+ iterations over about four months.<br /><br /><strong>Ready for a Global Audience:</strong><br />Localized into 14 languages, with live connection and battery status, a device whitelist and safeguards that stop commands from reaching non-Pulsar devices."
    },
    zh: {
      title: 'Pulsar 電競滑鼠網頁驅動程式',
      desc: '為 Pulsar 電競滑鼠打造的網頁版設定軟體：不用安裝程式，打開瀏覽器就能調整 DPI、回報率、按鍵與設定檔，也能更新韌體、配對接收器。已上線，支援 14 種語系。',
      content: "Website：<span>bbb.pulsar.gg</span><br /><br /><strong>用瀏覽器直接控制硬體：</strong><br />透過 WebHID API 直接讀寫滑鼠設定，包含最多 6 段 DPI（X/Y 軸可分開）、125～8000Hz 回報率、LOD 工作高度、防抖時間、Motion Sync、按鍵配置與 4 組設定檔，還能更新韌體與配對接收器，完全不需要安裝桌面程式。<br /><br /><strong>由我規劃的前端架構：</strong><br />以 Vue 3 + Vite + Pinia + Vue Router 打造單頁應用。我負責規劃頁面架構、狀態管理與元件拆分，並串接後端工程師提供的 JSON API，取得機種資料與韌體版本。<br /><br /><strong>AI 實作，人工把關：</strong><br />程式碼主要由 AI 代理實作，包含 USB 通訊協定的部分；架構與設計由我決定，並由我審查程式、在實機上逐項測試。歷時約四個月、經過 40 多次版本迭代後正式上線。<br /><br /><strong>面向全球玩家：</strong><br />支援 14 種語系，即時顯示連線與電量狀態，並以裝置白名單與防護機制，避免把指令送到不是 Pulsar 的裝置。"
    }
  }
};
