# 🐾 汪汪隊任務學習平板（Pup Learning Pad）

專為 **3 歲幼兒** 設計的零建置（Zero-Build）、離線 PWA 點選式英文與安全意識學習網頁。

## 功能模組

1. **個人化首頁與稱讚系統**（`index.html`）
   - 首次進入可設定小朋友姓名與喜愛的小隊長（阿奇、毛毛、天天、小礫、灰灰、路馬）。
   - 答對與過關時會以雙語語音接力喊出姓名稱讚，並累積星星 ⭐ 與金骨頭 🦴。
   - 右上角「⚙️ 家長」需長按 0.7 秒（或連點兩下）開啟，避免小朋友誤觸。
2. **🎨 顏色救援隊**（`games/colors.html`）
   - 結合 6 隻狗狗代表色（Blue / Red / Pink / Yellow / Green / Orange），支援「自由點點看」與「2 選 1 / 4 選 1 問答」。
3. **🔢 小礫挖骨頭**（`games/numbers.html`）
   - Stage 1（1–5）與 Stage 2（6–10），包含「數字點讀」、「點數裝骨頭進工程車」與「聽音找數字」。
4. **🔤 天天氣球大搜查**（`games/letters.html`）
   - 將 A–Z 拆分為 5 組（`A–E` ～ `U–Z`），點破氣球飛出對應動物／水果單字與發音。
5. **🐾 動物與生活寶庫**（`games/words.html`）
   - 漸進式 3 階段字庫：**Stage 1 水果** → **Stage 2 動物**（含叫聲）→ **Stage 3 生活物品**（連結安全故事），支援「🎁 躲貓貓探索」與「聽音找圖卡」。
6. **📖 汪汪隊安全故事屋**（`games/stories.html`）
   - 方案 B（預建高變化動態故事引擎）：涵蓋 **坐車安全、刷牙打怪獸、馬路不亂跑、不拿陌生人東西** 4 大主題 × 12 套分歧劇本 × 隨機夥伴與情境，每次打開都會生成不同變化且以小朋友為主角的 3 頁互動繪本。

## 本機試玩方式

- **方式 A（最簡單）**：直接用滑鼠雙擊 `index.html` 以 Chrome / Edge 開啟即可試玩（本專案刻意不使用 ES Module CORS 受限語法，`file://` 也能直接跑）。
- **方式 B（模擬平板 PWA）**：在專案根目錄執行任意靜態伺服器（例如 `python -m http.server 8080`），即可測試 Service Worker 離線快取。

## 部署到 GitHub Pages

1. 在 GitHub 建立新 Repository（建議公開或依帳號權限設定，美術圖騰全數為原創 SVG，無版權疑慮）。
2. 將 `paw-learning-pad` 資料夾內所有檔案推送到 `main` 分支根目錄。
3. 到 GitHub Repo 的 **Settings → Pages**，選擇 `Deploy from a branch` → `main` / `/ (root)`。
4. 用 iPad Safari 或 Android Chrome 開啟網址後，選擇「**加入主畫面**」，即可像原生 App 一樣全螢幕離線使用。
