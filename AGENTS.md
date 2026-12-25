# `serendipity-log` 專案規範

- 顯示名稱：繁體中文「岔路誌」、英文「Serendipity Log」。
- 定位：【沿用 `world-words` 極簡紙卡母版，檔案索引卡質感＋年份等寬標記】收錄 1,000 則真實可考的科學意外、宇宙理性微光與歷史偶然轉折（`zh-TW` / `en` 雙語敘事，外殼與說明支援 18 語系）。
- 目前版本狀態：`v002 · Beta`（`version.js` 保持標準格式 `const RELEASE = 'v002';`，畫面版號旁低調顯示 `· Beta`；`v001` 前 120 則 ID 與順序完全保留）。
- 嚴守 `../webapp-kit/docs/TASTE.md`：檔案館亞麻紙色與米白索引卡、克制紅藍細線、年份等寬 `tabular-nums` 不抖動、零廉價雞湯與說教、零滿屏 emoji、零外部執行期 CDN、零上傳隱私、主按鈕 ≥ 44×44px、桌機與手機直橫向零水平溢位。
- 資料保存：所有狀態（洗牌順序、書籤、語言、音效、雙語顯示偏好）僅存本機 `localStorage`（鍵名 `serendipity-log:state:v1`，帶 `schemaVersion: 1`，全部讀寫包 `try/catch`）。
- 單檔離線版：`offline.html` 由 `node tools/offline.mjs` 產生，保留 `feedback` 與 `otherApps` 官方連結白名單，Google 史料搜尋連結由 `app.js` 動態透過 `setAttribute('href', ...)` 設定，離線靜態頁零外部資源請求。
- 發布流程：透過 `../webapp-kit/tools/publish-app.mjs serendipity-log --publish --auto-queue` 發布並投遞公開目錄佇列；建倉前須先通過 `../webapp-kit/tools/gh-throttle.mjs`。
- 詳見 `docs/HANDOFF.md`、`docs/KNOWLEDGE.md` 與 `docs/RIGHTS.md`。
