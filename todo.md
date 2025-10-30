# MACY LIVE 專案 TODO

## 階段一: 設計系統與基礎架構
- [x] 配置品牌色彩系統 (黑 #000000、銀 #B8B8B8、電光藍 #00FFFF、粉紫 #C67EFF、亮橘 #FF9C33)
- [x] 設定字體系統 (Inter Bold for headings, Noto Sans for body)
- [x] 建立共用元件庫 (Button, Card, Avatar, Badge 等)
- [x] 設定動畫系統 (Framer Motion)
- [x] 建立響應式斷點系統

## 階段二: 核心頁面實作
- [x] Global Landing Page (品牌首頁)
  - [x] Hero Section with dynamic banner
  - [x] Creator Stories showcase
  - [x] Feature highlights
  - [x] CTA sections
- [x] Creator Portal (創作者入口)
  - [x] 個人化 Feed
  - [x] 收入摘要卡片
  - [x] 快速操作按鈕
  - [x] 學習進度追蹤
- [x] Live Room (直播間)
  - [x] 觀眾端介面
  - [x] 聊天室與彈幕
  - [x] 禮物系統 UI
  - [x] 即時數據顯示
  - [x] 主播端控制台
- [x] Creator Profile Page (創作者個人頁)
  - [x] 個人資料展示
  - [x] 作品集展示
  - [x] 直播時程表
  - [x] 粉絲互動區
  - [x] 關注按鈕與統計
- [x] Explore Page (探索頁面)
  - [x] 直播 Feed 列表
  - [x] 分類篩選
  - [x] 搜尋功能
  - [x] AI 推薦區塊

## 階段三: 進階功能
- [x] Global Ranking Page (全球排行榜)
  - [x] 多維度排行切換
  - [x] 創作者卡片展示
  - [x] 舞台光軌特效
  - [x] 篩選與搜尋
- [ ] Creator Academy (學習平台)
  - [ ] 課程列表與分類
  - [ ] 影片播放器
  - [ ] 學習進度追蹤
  - [ ] 測驗與認證系統
- [ ] Brand Partner Hub (品牌合作中心)
  - [ ] 創作者搜尋系統
  - [ ] 合作任務管理
  - [ ] 成效追蹤儀表板
  - [ ] 合約與結算功能

## 階段四: 動畫與特效
- [ ] 頁面轉場動畫
- [ ] 按鈕互動回饋
- [ ] 禮物特效動畫
- [ ] 舞台光軌效果
- [ ] 載入動畫

## 階段五: 優化與測試
- [ ] 響應式設計測試 (手機/平板/桌面)
- [ ] 效能優化
- [ ] 無障礙功能檢查
- [ ] 跨瀏覽器測試

## 階段六: 部署
- [ ] 建置優化
- [ ] 部署到生產環境
- [ ] SEO 優化
- [ ] 分析工具整合

## Bug 修復
- [x] 修復 LiveRoom 頁面的 useState hook 位置錯誤

## 新功能開發
- [x] 直播間頁面新增可開關的聊天室面板
  - [x] 添加開關按鈕
  - [x] 實作面板顯示/隱藏動畫
  - [x] 響應式佈局調整
- [x] 修復頁面間導航連結無法點擊的問題
- [x] 聊天室關閉時,有新訊息在聊天圖示上顯示紅點提示

## 資料庫與後端開發
- [ ] 升級專案到 web-db-user (包含後端、資料庫、使用者管理)
- [ ] 設計資料庫 schema (使用者、直播、訊息、禮物等)
- [ ] 實作後端 API (TRPC)
- [ ] 整合前端與後端

## Bug 修復
- [x] 修復發布後網站無法顯示的問題 (優化 Vite 建置配置)

## 新功能 - 使用者系統
- [x] 新增使用者個人資料頁面 (User Profile)
  - [x] 顯示使用者基本資訊 (名稱、email、登入方式)
  - [x] 顯示帳號建立時間和最後登入時間
  - [ ] 編輯個人資料功能
  - [ ] 頭像上傳功能
