# 專案交接（`serendipity-log`）

## 目標與使用情境
- 專案名稱：`serendipity-log`（繁中「岔路誌」／英文「Serendipity Log」）
- 版本與階段：`v001 · Beta`（首版建立與發布）
- 使用情境：全裝置靜態 Web App（偏手機單手拇指友善、桌機優雅居中）。開啟 1 秒內即讀一則真實可考的科學意外／宇宙理性微光／歷史偶然轉折，支援全輪不重複洗牌、本機書籤、精準 Google 史料深挖與 `#id` 深連結分享。

## 使用者已確認的偏好、專案例外及原因
- 使用者全權授權總控與專屬對話直接開工、驗收、`git`、`gh`、發布、送入投遞箱並收尾。
- 沿用 `world-words` 極簡紙卡母版，換上檔案索引卡質感、年份等寬標記、普魯士藍＋暗黃銅配色與清脆點卡滑紙音效。
- 語料規模：120 則（cosmos 16 / physics 16 / chemistry 16 / biology 14 / medicine 16 / computing 14 / earth 14 / history 14），`zh-TW` / `en` 雙語敘事，外殼支援 18 語系。
- 專案例外：無（完整對齊 `webapp-kit` 與 `TASTE.md`）。

## 檔案分工、資料保存、版本與快取機制
- 核心檔案：`index.html`、`style.css`、`app.js`、`entries.js`、`locales.js`、`version.js`、`versions.js`、`site.js`、`download.js`、`sw.js`、`manifest.webmanifest`、`LICENSE`。
- `localStorage`：`serendipity-log:state:v1`（`schemaVersion: 1`，保存 `lang`、`sound`、`bilingual`、`deck`、`cursor`、`bookmarks`，全部讀寫包 `try/catch`）。
- Service Worker：雙快取空間（`browser` 自動查版／`manual` 安裝版手動更新），不攔截 `file://` 或外部請求。

## 單檔離線版產生與驗收、授權和素材來源
- `offline.html` 由 `node tools/offline.mjs` 產生，內嵌完整 CSS/JS 與 MIT 授權全文，移除更新與歷史版本區塊，保留 `feedback` 與 `otherApps` 官方連結白名單。
- 授權與來源：詳見 `docs/RIGHTS.md` 與 `LICENSE`（MIT © 2026 TaiOne）。

## 本次更新的通用偏好與範本同步狀態
- 開工核對日期：2026-12-25。已完整閱讀 `C:\projects\webApp\AGENTS.md`、`webapp-kit/AGENTS.md`、`webapp-kit/START.md`、`webapp-kit/docs/TASTE.md` 與同層母版 `world-words`。

## 共用 webApps.html 與 GitHub 公開 webApps 目錄各自的登記及驗收狀態
- 狀態：待冷卻結束推送 GitHub Pages 後，透過 `publish-app.mjs serendipity-log --publish --auto-queue` 投遞公開目錄佇列。

## 本機預覽、測試、建置及發布指令
```powershell
node tools/icons.mjs
node tools/offline.mjs
node --test tools/verify.mjs
node tools/preview.mjs
node ..\webapp-kit\tools\stability-lint.mjs serendipity-log
node ..\webapp-kit\tools\stability-smoke.mjs serendipity-log
```

## GitHub 儲存庫、分支、Pages 來源、正式網址
- 儲存庫：`https://github.com/peterkuo/serendipity-log`（待建倉推送）
- 分支：`main`
- Pages 來源：待啟用（`main` 分支根目錄）
- 正式網址：`https://peterkuo.github.io/serendipity-log/`（待確認）

## 如何查核線上版本與本機待發布內容
- 正式部署後可執行 `node tools/smoke.mjs --url https://peterkuo.github.io/serendipity-log/` 核對 `index.html`、`version.js` 與 `offline.html`。

## 統計、搜尋驗證及索引狀態
- GoatCounter：已配置於 `site.js`，僅於正式網址 `https://peterkuo.github.io/serendipity-log/` 非 iframe 線上狀態送出一次無參數瀏覽計數。

## 已測項目與結果、實機待測項目
- `node --test tools/verify.mjs`：15/15 PASS（2026-12-25）
- `stability-lint.mjs serendipity-log`：0 error(s), 0 warn(s) PASS（2026-12-25）
- `stability-smoke.mjs serendipity-log`：5/5 gates PASS（2026-12-25）
- 待補：端對端互動巡檢、GitHub Pages 線上實測與真機 iOS/Android Safari/Chrome 實測（未來轉正式版前安排 Persona QA）。

## 已知限制與下一步
- 語料內文目前提供高品質 `zh-TW` / `en`，其餘 16 語系閱讀內文回退英文。
- `Beta` 階段後續可依真實回饋擴充更多亞洲／臺灣科學史檔案與條目分類篩選需求評估，並在轉正式版前完成 5 角色黑盒假人驗貨（Persona QA）。
