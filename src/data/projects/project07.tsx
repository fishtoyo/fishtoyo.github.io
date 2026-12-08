import type { ProjectItem } from '../projects';

// 物忘我 ItemsHere：個人專案（iOS App，畫面為 App 內建的示範假資料，於模擬器擷取）
export const project07: ProjectItem = {
  id: 7,
  mode: 'case-study',
  category: 'side',
  coverImage: '/assets/videos/project07.mp4',
  caseStudyList: [
    { media: '/assets/videos/project07.mp4', desc: { en: 'App walkthrough', zh: '操作展示' } },
    { media: '/assets/works/07-cover.jpg', desc: { en: 'Spaces, containers and item details', zh: '空間、收納與物品資訊' } },
    { media: '/assets/works/07-1.jpg', desc: { en: 'Space tabs', zh: '空間分頁' } },
    { media: '/assets/works/07-2.jpg', desc: { en: 'Nested storage and item details', zh: '層層收納與物品資訊' } },
    { media: '/assets/works/07-3.jpg', desc: { en: 'All items and photo album', zh: '全部物品與相簿' } },
  ],
  caseStudyBg: 'linear-gradient(111.25deg, #082642 0%, #164E81 100%)',
  caseStudyRightBg: 'transparent',
  translations: {
    en: {
      title: 'ItemsHere',
      desc: 'A native iOS app for keeping track of where things are stored at home. Spaces, furniture and boxes nest inside each other without limit, so any item can be found by its full storage path. In development.',
      content: "<strong>Native SwiftUI + SwiftData:</strong><br />A fully native iOS app built with SwiftUI and SwiftData, storing everything on the device. About 24,000 lines of Swift, organized into Models, ViewModels, Services and Views.<br /><br /><strong>Built with AI, Verified by Hand:</strong><br />AI coding agents wrote most of the code. I set the product direction, architecture, data model and design system, reviewed the output and tested every flow on a real iPhone, across about 100 commits since August 2026.<br /><br /><strong>Unlimited Nested Storage:</strong><br />Spaces, furniture and containers form a self-referencing tree, so a box can sit inside a cabinet inside a room, as many levels deep as needed. Every item shows its full path, and items and boxes can be moved, or sent back to their usual place in one tap.<br /><br /><strong>Built for Everyday Use:</strong><br />QR code labels let you preview a box's contents without opening it. Items support photos, prices, dates and expiry reminders, and deleted items go to a trash bin for 90 days before they are removed for good.<br /><br /><strong>A Design System in Code:</strong><br />Colors, type sizes, spacing, corner radii, motion and icons are all defined as design tokens and shared components, so every screen stays consistent."
    },
    zh: {
      title: '物忘我 ItemsHere',
      desc: '記錄家中物品放在哪裡的原生 iOS App。空間、傢俱與收納箱可以無限層層收納，每件物品都能用完整路徑找到。開發中。',
      content: "<strong>原生 SwiftUI + SwiftData：</strong><br />以 SwiftUI 與 SwiftData 打造的原生 iOS App，資料全部存在手機本機。約 24,000 行 Swift，依 Models、ViewModels、Services、Views 分層。<br /><br /><strong>AI 實作，人工把關：</strong><br />程式碼主要由 AI 代理實作；產品方向、架構、資料模型與設計系統由我決定，並由我審查程式、在實機 iPhone 上逐項測試。自 2026 年 8 月起累積約 100 次提交。<br /><br /><strong>無限層級的收納結構：</strong><br />空間、傢俱與收納容器以自我參照的樹狀結構串起來，箱子可以放在櫃子裡、櫃子放在房間裡，層數不限。每件物品都會顯示完整的收納路徑，物品與箱子可以搬移，也能一鍵歸回原位。<br /><br /><strong>貼近日常的功能：</strong><br />收納箱貼上 QR Code，掃描就能預覽箱內物品，不用打開。物品可以記錄照片、價格、日期與到期提醒，刪除後會先放進資料暫存區 90 天才永久刪除。<br /><br /><strong>寫進程式的設計系統：</strong><br />顏色、字級、間距、圓角、動畫與圖示都定義成設計 Token 與共用元件，讓每個畫面保持一致。"
    }
  }
};
