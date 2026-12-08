import type { ProjectItem } from '../projects';

// EngIsle 英文單字學習島：個人專案（iOS App，畫面為 App 內建單字包，於模擬器擷取）
export const project08: ProjectItem = {
  id: 8,
  mode: 'case-study',
  category: 'side',
  coverImage: '/assets/videos/project08.mp4',
  caseStudyList: [
    { media: '/assets/videos/project08.mp4', desc: { en: 'Quiz walkthrough', zh: '測驗操作展示' } },
    { media: '/assets/works/08-cover.jpg', desc: { en: 'Word library, quiz and results', zh: '單字庫、測驗與結果' } },
    { media: '/assets/works/08-1.jpg', desc: { en: 'Light, dark and playful themes', zh: '淺色、深色與活潑三種外觀' } },
    { media: '/assets/works/08-2.jpg', desc: { en: 'Quiz settings and question types', zh: '測驗設定與題型' } },
    { media: '/assets/works/08-3.jpg', desc: { en: 'Flashcards', zh: '單字卡片' } },
    { media: '/assets/works/08-4.jpg', desc: { en: 'Results and study calendar', zh: '測驗結果與行事曆' } },
  ],
  caseStudyBg: 'linear-gradient(111.25deg, #082642 0%, #164E81 100%)',
  caseStudyRightBg: 'transparent',
  translations: {
    en: {
      title: 'EngIsle',
      desc: 'A native iOS app for learning English vocabulary: build your own word library, record your own pronunciation, and review with five quiz types and flashcards. Comes with a 746-word elementary GEPT pack. In development.',
      content: "<strong>Native SwiftUI, Fully Offline:</strong><br />Built with SwiftUI, with words, quiz history and audio recordings stored as local files on the device — no account, no ads, no cloud. Includes backup and restore.<br /><br /><strong>Built with AI, Verified by Hand:</strong><br />AI coding agents wrote most of the code. I decided the features, quiz rules and interface, reviewed the output and tested everything on a real iPhone.<br /><br /><strong>Five Quiz Types:</strong><br />English-to-Chinese and Chinese-to-English multiple choice, fill-in-the-blank spelling with example sentences, and two listening modes. Each type can be switched on or off, and words you get wrong are collected for extra practice.<br /><br /><strong>Hear It, Say It:</strong><br />Every word can be played with text-to-speech at a learner-friendly pace, or with your own recorded pronunciation. Flashcards flip between the word and its meaning.<br /><br /><strong>Built-in Word Packs & Habit Tracking:</strong><br />Import a 746-word elementary GEPT pack or themed packs (colors, weather, animals and more) without overwriting your own words. A calendar marks every day you finished a quiz.<br /><br /><strong>Three Looks:</strong><br />Light, dark and a colorful playful theme, plus sound effects and a larger text option."
    },
    zh: {
      title: 'EngIsle 英文單字學習島',
      desc: '背英文單字的原生 iOS App：自己建立單字庫、錄下自己的發音，用五種測驗題型與單字卡複習。內建初級英檢 746 個單字。開發中。',
      content: "<strong>原生 SwiftUI，完全離線：</strong><br />以 SwiftUI 打造，單字、測驗紀錄與錄音都以檔案存在手機本機，不用帳號、沒有廣告、不上雲端，並提供備份與還原。<br /><br /><strong>AI 實作，人工把關：</strong><br />程式碼主要由 AI 代理實作；功能規劃、測驗規則與介面由我決定，並由我審查程式、在實機 iPhone 上逐項測試。<br /><br /><strong>五種測驗題型：</strong><br />英翻中、中翻英選擇題、附例句的填空拼字，以及兩種聽力測驗，每種題型都可以自由開關；答錯的單字會集中到「需加強」，方便再練習。<br /><br /><strong>聽得到也說得出：</strong><br />每個單字都能用語音朗讀（語速調慢、適合學習），也能播放自己錄的發音；單字卡片模式可以翻面對照單字與意思。<br /><br /><strong>內建單字包與學習紀錄：</strong><br />可匯入初級英檢 746 個單字，或顏色、天氣、動物等主題單字包，不會覆蓋自己的單字；行事曆會標記每天有沒有完成測驗。<br /><br /><strong>三種外觀：</strong><br />淺色、深色與色彩繽紛的活潑模式，另有點擊音效與放大顯示選項。"
    }
  }
};
