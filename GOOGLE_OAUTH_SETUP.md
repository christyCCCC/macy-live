# Google OAuth 設定指南

## 前置準備

### 1. Google Cloud Console 設定

1. 前往 [Google Cloud Console](https://console.cloud.google.com/)
2. 創建新專案或選擇現有專案
3. 啟用 Google+ API:
   - 導航到「API 和服務」→「程式庫」
   - 搜尋「Google+ API」
   - 點擊「啟用」

### 2. 創建 OAuth 2.0 憑證

1. 導航到「API 和服務」→「憑證」
2. 點擊「建立憑證」→「OAuth 用戶端 ID」
3. 選擇應用程式類型:「網頁應用程式」
4. 設定名稱:「MACY LIVE」
5. 授權的 JavaScript 來源:
   ```
   http://localhost:3000
   https://your-production-domain.com
   ```
6. 授權的重新導向 URI:
   ```
   http://localhost:3000/api/auth/google/callback
   https://your-production-domain.com/api/auth/google/callback
   ```
7. 點擊「建立」
8. 複製「用戶端 ID」和「用戶端密鑰」

### 3. 環境變數設定

在專案根目錄創建 `.env` 文件(如果不存在),添加以下環境變數:

```env
# Google OAuth
GOOGLE_CLIENT_ID=your_google_client_id_here
GOOGLE_CLIENT_SECRET=your_google_client_secret_here
GOOGLE_CALLBACK_URL=http://localhost:3000/api/auth/google/callback
```

**生產環境:**
```env
GOOGLE_CALLBACK_URL=https://your-domain.com/api/auth/google/callback
```

## 使用方式

### 用戶登入流程

1. 用戶點擊「使用 Google 帳號登入」按鈕
2. 重定向到 Google 登入頁面
3. 用戶授權應用程式
4. Google 重定向回 `/api/auth/google/callback`
5. 後端驗證 Google token
6. 創建或查找用戶帳號
7. 建立 session 並導向首頁

### 資料庫整合

Google OAuth 登入的用戶會自動創建帳號,資料欄位:
- `email`: Google 帳號 Email
- `name`: Google 顯示名稱
- `avatar`: Google 頭像 URL
- `loginMethod`: 設為 "google"
- `openId`: Google 用戶 ID

## 測試

1. 啟動開發伺服器: `pnpm dev`
2. 訪問 http://localhost:3000/login
3. 點擊「使用 Google 帳號登入」
4. 完成 Google 授權流程
5. 確認成功登入並導向首頁

## 注意事項

- **開發環境**: 確保 `http://localhost:3000` 已添加到授權來源
- **生產環境**: 使用 HTTPS 並更新環境變數
- **隱私權政策**: Google 要求應用程式提供隱私權政策連結
- **品牌指南**: 遵循 [Google 品牌指南](https://developers.google.com/identity/branding-guidelines)

## 疑難排解

### 錯誤: redirect_uri_mismatch
- 確認 Google Console 中的重定向 URI 與環境變數完全一致
- 包含 protocol (http/https)、domain 和 path

### 錯誤: invalid_client
- 檢查 Client ID 和 Client Secret 是否正確
- 確認環境變數已正確載入

### 用戶無法登入
- 檢查 Google+ API 是否已啟用
- 查看伺服器日誌獲取詳細錯誤訊息
