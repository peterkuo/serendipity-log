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
- 公開目錄投遞箱：`directory_queue` 已入列（id: `65`，`status: pending`，`version: v001`，`sha: 6a6e9e61f60de25eae4b54ea4fafbe2a078a1e5e`，`url: https://peterkuo.github.io/serendipity-log/`），待 `webApps` 專屬窗口批次執行 `flush`。
  - 說明：本次持有 `serendipity-log` 單一寫入鎖執行 `--publish --auto-queue` 時，因 `webApps` 閒置導致工具嘗試檢查雙鎖覆蓋範圍而拒接；改以 `--publish --queue` 完成發布驗證並原子寫入投遞箱。
- Local 測試清單（`webapp-kit/catalog.local`）：尚未登記 `serendipity-log`，待另行補登並刷新 `webApps.html`（本次執行環境連線 `peterkuo.github.io:443` 逾時）。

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
- 儲存庫：`https://github.com/peterkuo/serendipity-log`（已建立公開倉，英文 About 與 Website 已設定）
- 分支：`main`（追蹤 `origin/main`，初始發布提交 `6a6e9e61f60de25eae4b54ea4fafbe2a078a1e5e`）
- Pages 來源：`build_type: legacy`、`main` 分支根目錄 `/`（`https_enforced: true`）
- Pages 建置狀態：GitHub API 回報 `status: built`（提交 `6a6e9e61f60de25eae4b54ea4fafbe2a078a1e5e`，`updated_at: 2026-12-25T13:34:09Z`）
- 正式網址：`https://peterkuo.github.io/serendipity-log/`
- CI 工作流程註記：目前 `gh` OAuth Token 僅含 `gist`、`read:org`、`repo` 權限（不含 `workflow` scope），首次推送被拒後已移除 `.github/workflows/verify.yml` 並 amend 初始提交；日後若授權 `workflow` scope 可從 `webapp-kit` 範本補回。

## 如何查核線上版本與本機待發布內容
- 正式部署後可執行 `node tools/smoke.mjs --url https://peterkuo.github.io/serendipity-log/` 核對 `index.html`、`version.js` 與 `offline.html`。

## 統計、搜尋驗證及索引狀態
- GoatCounter：已配置於 `site.js`，僅於正式網址 `https://peterkuo.github.io/serendipity-log/` 非 iframe 線上狀態送出一次無參數瀏覽計數。

## 已測項目與結果、實機待測項目
- `node --test tools/verify.mjs`：15/15 PASS（2026-12-25，移除 `.github/workflows/verify.yml` 後重驗通過）
- `stability-lint.mjs serendipity-log`：0 error(s), 0 warn(s) PASS（2026-12-25）
- `stability-smoke.mjs serendipity-log`：5/5 gates PASS（2026-12-25）
- 遠端推送核對：`git rev-parse HEAD` 與 `git ls-remote origin refs/heads/main` 均為 `6a6e9e61f60de25eae4b54ea4fafbe2a078a1e5e`；GitHub Pages API 回報 `status: built`。
- 未在本機驗成：`node tools/smoke.mjs --url https://peterkuo.github.io/serendipity-log/` 與 `curl.exe` 連線 `peterkuo.github.io:443`（含既有 `/webApps/`）皆逾時，未能取得 HTTP 200 回應；留待可連線環境或實機複驗。
- 待補：GitHub Pages 正式站 HTTP/瀏覽器複驗、`webApps` 公開目錄 `flush` 與 `catalog.local` 補登、真機 iOS/Android Safari/Chrome 實測（未來轉正式版前安排 Persona QA）。

## 已知限制與下一步
- 語料內文目前提供高品質 `zh-TW` / `en`，其餘 16 語系閱讀內文回退英文。
- 目前環境無法直連 `peterkuo.github.io:443`（連線逾時），且 `gh` Token 無 `workflow` scope 故未包含 `.github/workflows/verify.yml`。
- 下一步：由 `webApps` 專屬窗口執行 `directory-queue.mjs flush` 完成公開目錄首次收錄（注意首次新收錄可能需補文案審核）、補登 `catalog.local` 並於可連線環境執行 `node tools/smoke.mjs --url https://peterkuo.github.io/serendipity-log/` 與實機驗收。
- `Beta` 階段後續可依真實回饋擴充更多亞洲／臺灣科學史檔案與條目分類篩選需求評估，並在轉正式版前完成 5 角色黑盒假人驗貨（Persona QA）。
