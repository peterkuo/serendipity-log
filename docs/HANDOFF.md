# 專案交接（`serendipity-log`）

## 目標與使用情境
- 專案名稱：`serendipity-log`（繁中「岔路誌」／英文「Serendipity Log」）
- 版本與階段：`v003 · Beta`（依 `docs/REVIEW.md` 完成 Top 3 體驗升級與關鍵狀態 Bug 修繕）
- 使用情境：全裝置靜態 Web App（偏手機單手拇指友善、桌機優雅居中）。開啟 1 秒內即讀一則真實可考的科學意外／宇宙理性微光／歷史偶然轉折，支援全輪不重複洗牌、本機書籤、精準 Google 史料深挖與 `#id` 深連結分享。

## 使用者已確認的偏好、專案例外及原因
- 使用者全權授權總控與專屬對話直接開工、驗收、`git`、`gh`、發布、送入投遞箱並收尾。
- 沿用 `world-words` 極簡紙卡母版，換上檔案索引卡質感、年份等寬標記、普魯士藍＋暗黃銅配色與清脆點卡滑紙音效。
- 語料規模：**1,000 則**（8 大分類均分各 **125 則**：`cosmos`、`physics`、`chemistry`、`biology`、`medicine`、`computing`、`earth`、`history`；100% 保留 `v001` 既有前 120 則原 ID 與順序，避免舊 `#id` 分享連結跑位），`zh-TW` / `en` 雙語敘事，外殼支援 18 語系。
- 編號顯示：主卡索引升級為最小 4 位數等寬格式（如 `0042 / 1000`），移除冗長 `FILE ` 前綴，在桌機、手機直向／橫向與 `de`、`ar`（RTL）皆零換行、零像素抖動。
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
- `v003 · Beta` 驗證（2026-12-26，依 `docs/REVIEW.md` 批次修繕）：
  - 修繕摘要：
    1. **瀏覽歷史退回與狀態隔離**：新增最多 30 筆瀏覽歷史堆疊、`#prevBtn`（緊貼底部「抽下一則」左側，44px+ 熱區）與 `ArrowLeft` / `P` 快捷鍵；點擊書籤與 `#id` 深連結不再覆寫 `state.cursor` 洗牌游標；`#errorReset` 改為保留 `state.bookmarks` 僅重設設定與牌堆。
    2. **桌面分享引言包與離線深挖保護**：無 `navigator.share` 時剪貼簿複製 `[year] title — story\nurl` 完整引言與連結；離線時攔截 `#searchBtn` 改複製檢索關鍵字並以 Toast 友善提示。
    3. **卡面瘦身、原地領域篩選、頂列減法與 Top Layer Toast**：移除卡身重複年份 `#entryYearLabel`；手機直向恢復顯示 `#cardTag` 並升級為 44px 熱區原地 125 則領域篩選器；將低頻 `<select id="language">` 從 `.topbar` 收進 `#helpDialog` 偏好設定區使手機頂列回歸單行；`#toast` 改採 `popover="manual"` Top Layer 顯示不被 `<dialog>` 遮擋；同步補齊 18 語系文案並重建 `offline.html`。
  - `node --test tools/verify.mjs`：15/15 PASS
  - `stability-lint.mjs serendipity-log`：0 error(s), 0 warn(s) PASS
  - `stability-smoke.mjs serendipity-log`：5/5 gates PASS
  - 行為驗證腳本：7/7 PASS（深連結不劫持游標、上一則退回、桌面分享引言包、離線搜尋攔截複製、領域篩選 125/1000 切換、`#errorReset` 保留書籤）。
- `v002 · Beta` 驗證（2026-12-25）：
  - 全庫語料結構與跨分類查重：`1,000` 則（8 分類各 125 則），前 120 則原 ID 順序 100% 保留，`id`／`title.zh`／`title.en`／`story.zh`／`story.en`／`query` 零重複，跨分類高重疊查詢配對 `0` 對；`offline.html` 約 `1.23 MB`（`file://` 實開 `0` 錯誤）。
  - `node --test tools/verify.mjs`：15/15 PASS（已強化檢查 `title.zh`、`story.zh/en`、`query` 零重複與 `>= 1000` 筆數下限）
  - `stability-lint.mjs serendipity-log`：0 error(s), 0 warn(s) PASS
  - `stability-smoke.mjs serendipity-log`：5/5 gates PASS
  - 無頭瀏覽器 CDP 實測（`en 1280x800`、`zh-TW/de/ar 390x844`、`zh-TW 844x390`）：`cardIndex` 全數符合 `^\d{4} / 1000$`、`getClientRects().length === 1`、`jitterPx: 0`、零水平溢位、`card-head` 零溢位（移除負邊距後 `scrollWidth === clientWidth`）、手機橫向 `844x390` 全數免捲動可達且零被遮擋／零小於 44px 按鈕；1,000 則全輪洗牌唯一性 `1000/1000`（耗時 `1.2 ms`、`localStorage` 約 `27.6 KB`）、書籤重整還原 PASS、新舊 `#id` 深連結 PASS、`file://` 開啟 `offline.html` PASS、0 `console.error` / `pageerror`。
- 待補：GitHub Pages `v002` 正式站 HTTP/瀏覽器複驗、`webApps` 公開目錄 `flush` 與 `catalog.local` 補登、真機 iOS/Android Safari/Chrome 實測（未來轉正式版前安排 Persona QA）。

## 已知限制與下一步
- 語料內文目前提供高品質 `zh-TW` / `en`，其餘 16 語系閱讀內文回退英文。
- 目前環境無法直連 `peterkuo.github.io:443`（連線逾時），且 `gh` Token 無 `workflow` scope 故未包含 `.github/workflows/verify.yml`。
- 下一步：由 `webApps` 專屬窗口執行 `directory-queue.mjs flush` 完成公開目錄首次收錄（注意首次新收錄可能需補文案審核）、補登 `catalog.local` 並於可連線環境執行 `node tools/smoke.mjs --url https://peterkuo.github.io/serendipity-log/` 與實機驗收。
- `Beta` 階段後續可依真實回饋擴充更多亞洲／臺灣科學史檔案與條目分類篩選需求評估，並在轉正式版前完成 5 角色黑盒假人驗貨（Persona QA）。
