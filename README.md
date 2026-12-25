# 岔路誌 · Serendipity Log

> 「許多改寫人類認知的時刻，最初只是實驗室裡的一道雜訊、沒洗的培養皿，或一顆掉進洞穴的小石頭。」

極簡檔案索引紙卡 Web App，收錄 **1,000 則** 真實可考的科學意外、宇宙理性微光與歷史偶然轉折。沿用 `world-words` 的素紙卡母版，換上檔案館石膏亞麻底紙、普魯士藍主色、克制紅藍索引細線與年份等寬標記，100% 純靜態、零上傳、可完全離線閱讀。

## 主要特色

- **1,000 則跨領域核實檔案**：涵蓋宇宙（125）、物理（125）、化學（125）、生命（125）、醫學（125）、運算（125）、地球（125）、歷史（125），如宇宙微波背景輻射的鴿糞雜訊（1964）、超新星鑄造血液中的鐵（1957）、未洗培養皿上的盤尼西林（1928）、雷達旁融化的花生巧克力棒（1945）。
- **全輪不重複洗牌**：採 Fisher-Yates 洗牌順序瀏覽完整 1,000 則，一輪內保證不重複，結束時自動避開上一張重洗。
- **精準史料深挖**：每張卡提供 1–2 句精煉敘事、年份事件出處與精準 Google 檢索關鍵字。
- **專屬 `#id` 深連結與本機書籤**：一鍵分享直接鎖定該則檔案卡；收藏書籤僅留本機，刪除後提供復原 Toast。
- **雙語敘事＋18 語系系統外殼**：檔案內容以繁體中文與英文撰寫（可於 `?` 切換單語／雙語並讀），系統說明、安裝、分享與錯誤復原介面支援 18 種語系（含 `ar` RTL）。
- **零外部依賴與可帶走離線版**：無外部 CDN、無追蹤閱讀行為，提供可雙擊開啟的單檔 `offline.html`（`Ctrl+S` / `⌘+S`）。
- **克制微音效與鍵盤支援**：內建 Web Audio 輕巧索引卡點卡與滑紙聲（預設開啟，可於 `?` 靜音），支援 `Space` / `→` / `N` 抽下一則、`B` 書籤、`S` 分享、`?` 說明、`Esc` 關閉。

## 線上與本機使用

- 線上正式網址：`https://peterkuo.github.io/serendipity-log/`
- 原始碼：`https://github.com/peterkuo/serendipity-log`

### 本機預覽與驗證

```powershell
# 靜態與離線版驗證（15 項單元測試）
node --test tools/verify.mjs

# 啟動本機預覽伺服器（預設 http://127.0.0.1:4173）
node tools/preview.mjs

# 重建圖示與單檔離線版
node tools/icons.mjs
node tools/offline.mjs
```

從工作區根目錄也可執行共用檢查：

```powershell
node .\webapp-kit\tools\stability-lint.mjs serendipity-log
node .\webapp-kit\tools\stability-smoke.mjs serendipity-log
```

## 檔案分工

- `index.html` / `style.css` / `app.js`：極簡檔案卡介面、洗牌、書籤、深連結、音效與快捷鍵邏輯。
- `entries.js`：1,000 則原創核實雙語語料庫（保留 `v001` 既有前 120 則原 ID 與順序）。
- `locales.js`：18 語系介面、說明、安裝與更新文字。
- `version.js` / `versions.js` / `site.js` / `download.js` / `sw.js`：版號管理、歷史版本按需載入、PWA 安裝／手動更新分離與純線上頁面計數（GoatCounter）。
- `offline.html`：由 `node tools/offline.mjs` 產生的可攜式單檔離線版。
- `icons/`：由 `node tools/icons.mjs` 產生的零依賴 PNG 圖示（180 / 192 / 512）。
- `tools/`：預覽、離線打包、圖示生成、版本封存、驗證、煙霧測試與發布腳本。

## 隱私與授權

- 零帳號、零上傳、不記錄書籤／點擊／閱讀行為，所有偏好與書籤僅保存於本機 `localStorage`（`serendipity-log:state:v1`）。
- 僅在正式線上網址（`https://peterkuo.github.io/serendipity-log/`）且非 iframe、非離線狀態時，透過 GoatCounter 計算一次不含參數與雜湊的公開頁面瀏覽。
- 採用 [MIT License](LICENSE) © 2026 TaiOne。
