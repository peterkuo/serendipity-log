# 權利與素材來源紀錄（RIGHTS）

- **專案名稱**：岔路誌（`serendipity-log` / Serendipity Log）
- **著作權與授權**：Copyright (c) 2026 TaiOne，以 MIT License 釋出（詳見 `LICENSE`）。
- **文字語料（`entries.js`）**：1,000 則科學史、天文學、醫學、計算機科學、地質與歷史轉折條目（8 大分類各 125 則），均依據公開史料與學術史實原創改寫為繁體中文與英文精煉摘要，不含受版權保護之逐字譯文或外部引用長文；每則皆附事件年份、人物／機構出處與公開 Google 檢索關鍵字供查證。
- **多語介面文字（`locales.js`）**：18 語系系統說明與安裝外殼承襲同系列母版 `world-words`（同作者 TaiOne，MIT License），產品專屬詞條為本次原創撰寫。
- **視覺圖示（`icons/app-180.png`, `app-192.png`, `app-512.png`）**：由 `tools/icons.mjs` 以 Node.js 內建 `zlib` 程式化繪製的幾何圖示，無外部圖片或字型授權負擔。
- **音效**：由 `app.js` 透過瀏覽器原生 Web Audio API 即時合成，無任何外部音檔。
- **外部執行期相依**：零外部 CDN、零第三方前端函式庫。僅在正式線上頁（`https://peterkuo.github.io/serendipity-log/`）包含不含個資與查詢參數的 GoatCounter 單次瀏覽計數，以及說明頁底部導向官方 `webApps` 與意見箱連結。
