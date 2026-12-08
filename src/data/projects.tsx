import React from 'react';
import { project01 } from './projects/project01';
import { project02 } from './projects/project02';
import { project03 } from './projects/project03';
import { project04 } from './projects/project04';
import { project05 } from './projects/project05';
import { project06 } from './projects/project06';
import { project07 } from './projects/project07';
import { project08 } from './projects/project08';

// 定義專案支援的兩種模式
export type ProjectMode = 'case-study' | 'code-demo';

// 作品分類（精選與實驗室的篩選鈕）：client 客戶專案、side 個人專案、tool 小工具
export type ProjectCategory = 'client' | 'side' | 'tool';

export interface ProjectTranslations {
  title: string;
  desc: string;
  content?: string; // 模式 2 或 3 專用：詳細內容的 HTML 結構
}

export interface ProjectSlide {
  media: string; // 圖片或 .mp4 影片網址
  desc?: {       // 輪播下方顯示的簡短描述
    en: string;
    zh: string;
  };
}

export interface ProjectItem {
  id: number;
  mode: ProjectMode;
  category: ProjectCategory;
  coverImage: string; // 列表顯示的封面路徑 (支援圖片或 .mp4 影片)
  link?: string; // 只作紀錄，網站上不顯示也不連結
  caseStudyList?: ProjectSlide[]; // 模式 2 專用：圖文輪播的媒體與描述列表
  caseStudyBg?: string; // 模式 2 專用：右側輪播區塊的自訂背景 (支援顏色代碼或 CSS background 語法)
  caseStudyRightBg?: string; // 模式 2 專用：右側輪播區塊的獨立背景
  codeDemo?: {  // 模式 3 專用：程式碼實作資料
    html?: string;
    css?: string;
    tsx?: string;
    vue?: string;
  };
  demoComponent?: React.ReactNode; // 模式 3 專用：真實要渲染的 React 實作元件
  translations: {
    en: ProjectTranslations;
    zh: ProjectTranslations;
  };
}

// 作品列表（依此順序顯示）：單字英雄、Wave EIP、物忘我、EngIsle、Pulsar 滑鼠驅動、企業形象官網、大型 B2B 專案、CSS 三角形產生器
export const worksList: ProjectItem[] = [
  project01,
  project05,
  project07,
  project08,
  project06,
  project03,
  project02,
  project04
];