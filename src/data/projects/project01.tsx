import type { ProjectItem } from '../projects';

export const project01: ProjectItem = {
  id: 1, 
  mode: 'case-study',
  category: 'side',
  link: 'https://www.wordhero.tw',
  coverImage: '/assets/videos/project01.mp4',
  caseStudyList: [
    {
      media: '/assets/videos/project01.mp4',
      desc: {
        en: 'Vocabulary challenge interface',
        zh: '雙風格的畫面切換'
      }
    },
    {
      media: '/assets/works/01.png',
      desc: {
        en: 'Product catalog scrolling effect',
        zh: '首頁單字測驗'
      }
    }
  ],
  caseStudyBg: 'linear-gradient(111.25deg, #082642 0%, #164E81 100%)',
  caseStudyRightBg: 'transparent',
  translations: {
    en: {
      title: 'Word Hero',
      desc: 'To help children easily practice English vocabulary, I built a learning platform using Vue and AI. It features a complete authentication system, allowing kids to learn through interactive level-based challenges.',
      content: "Website: <span>www.wordhero.tw</span><br /><br />An interactive English vocabulary platform for children, with separate views for students and teachers.<br /><br /><strong>Built with AI, Verified by Hand:</strong><br />AI coding agents wrote most of the code, including the PHP API and database layer. I set the product direction, designed the UI, planned the system architecture and data tables, reviewed the output and tested every flow.<br /><br /><strong>A Complete Learning Loop:</strong><br />Member login and role-based permissions, level-based vocabulary challenges, score tracking, personal word lists and flexible level creation.<br /><br /><strong>Frontend Stack:</strong><br />Built with Vue 3 and Vite, with styles managed in SCSS.<br /><br /><strong>Custom Dual-Theme Interface:</strong><br />Two playful visual themes designed for how children learn, to keep them motivated."
    },
    zh: {
      title: '單字英雄',
      desc: '為了讓孩子能隨手練習英文單字，使用Vue框架與AI協助，建立一個英文單字的測驗平台，目前規劃完整的登入系統與權限設計、成績紀錄、單字管理與關卡建立。',
      content: "線上網址：<span>www.wordhero.tw</span><br /><br />專為兒童設計的互動式英文單字學習平台，分成學生與老師兩種介面。<br /><br /><strong>AI 實作，人工把關：</strong><br />程式碼主要由 AI 代理實作，包含 PHP API 與資料庫的部分；產品方向、UI 設計、系統架構與資料表規劃由我決定，並由我審查程式、逐項測試。<br /><br /><strong>完整的學習功能：</strong><br />會員登入與權限控管、單字闖關測驗、學習成績追蹤、個人化單字庫管理，以及彈性的關卡建立功能。<br /><br /><strong>前端技術：</strong><br />採用 Vue 3 與 Vite 開發介面，以 SCSS 管理樣式。<br /><br /><strong>客製化雙風格介面：</strong><br />針對兒童學習情境，設計活潑的雙風格切換介面，提升學習動機。"
    }
  }
};