import type { ProjectItem } from '../projects';

// Wave EIP：個人專案（畫面為種子資料的虛構員工與專案）
export const project05: ProjectItem = {
  id: 5,
  mode: 'case-study',
  category: 'side',
  coverImage: '/assets/works/05-cover.jpg',
  caseStudyList: [
    { media: '/assets/works/05-1.jpg', desc: { en: 'Dashboard overview', zh: '首頁儀表板' } },
    { media: '/assets/works/05-2.jpg', desc: { en: 'Approval center', zh: '簽核中心' } },
    { media: '/assets/works/05-3.jpg', desc: { en: 'Team calendar', zh: '行事曆' } },
    { media: '/assets/works/05-4.jpg', desc: { en: 'Project management', zh: '專案管理' } },
    { media: '/assets/works/05-5.jpg', desc: { en: 'Employee directory', zh: '員工管理' } },
  ],
  caseStudyBg: 'linear-gradient(111.25deg, #082642 0%, #164E81 100%)',
  caseStudyRightBg: 'transparent',
  translations: {
    en: {
      title: 'Wave EIP',
      desc: 'An enterprise information portal for internal use — leave and attendance, approvals, calendar, clients and projects, payroll and HR — built end to end with Vue, NestJS and AI assistance.',
      content: "<strong>Full-Stack Monorepo Architecture:</strong><br />A pnpm + Turborepo monorepo with a Vue 3 + TypeScript + Tailwind CSS frontend and a NestJS + Prisma + PostgreSQL backend, running locally on Docker with Redis and a mail-testing service.<br /><br /><strong>Configurable Approval Engine:</strong><br />Multi-step approval flows routed by department head, role or a named employee, with automatic skipping and withdrawal. Leave and overtime requests calculate hours and balances in real time, check for overlaps, and send in-app and email notifications through a job queue.<br /><br /><strong>Secure Authentication & Permissions:</strong><br />JWT login with short-lived access tokens and rotating refresh-token cookies (reuse detection revokes every session), role-based permission guards, a role–permission matrix and audit logs.<br /><br /><strong>Design System First:</strong><br />Started by comparing three homepage concepts, then documented the chosen direction as design tokens — colour, type, spacing — so every screen stays consistent and accessible (4.5:1 contrast, full keyboard support)."
    },
    zh: {
      title: 'Wave EIP 企業資訊入口',
      desc: '公司內部使用的企業資訊入口網站：差勤請假、簽核、行事曆、客戶與專案、財務人事。從設計規範、前端到後端 API 與資料庫，結合 AI 協助獨立完成。',
      content: "<strong>完整的全端 Monorepo 架構：</strong><br />以 pnpm + Turborepo 管理前後端，前端採用 Vue 3 + TypeScript + Tailwind CSS，後端為 NestJS + Prisma + PostgreSQL，本機以 Docker 建置資料庫、Redis 與寄信測試環境。<br /><br /><strong>可設定關卡的簽核引擎：</strong><br />簽核流程可依部門主管、角色或指定員工設定多個關卡，支援自動略過與撤回。請假與加班即時試算時數與額度、檢查時段重疊，並透過佇列發送站內通知與 Email。<br /><br /><strong>安全的登入與權限控管：</strong><br />JWT 登入搭配短效 Access Token 與可輪替的 Refresh Token（偵測重複使用即撤銷所有登入），加上權限守衛、角色權限矩陣與稽核紀錄。<br /><br /><strong>先訂設計規範再開發：</strong><br />先比較三款首頁設計稿，定案後整理成色彩、字級、間距等 Design Token，讓全站畫面一致，並符合文字對比 4.5:1、可完整鍵盤操作的無障礙要求。"
    }
  }
};
