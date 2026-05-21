## 📋 Google Form | 表單切版與動態互動練習

本專案為原生 HTML5 表單元件的切版練習。透過純 CSS3 還原 Google 表單卡片式視覺，並結合 JavaScript 實作「清除選取項目」互動。

### 📝 實作重點

- **JavaScript 動態微互動**：
  - **群組事件監聽**：運用 `querySelectorAll` 與 `forEach` 迴圈，動態監聽所有單選按鈕（Radio），在使用者點選時切換顯示清除按鈕（`display: block`）。
  - **表單狀態重設**：點擊清除按鈕時，透過迴圈將所有按鈕的 `checked` 屬性重設為 `false`，解決原生 HTML 單選按鈕選取後無法取消的痛點。
- **輸入框點擊聚焦漸變**：對 `.text-input` 使用 `border: none` 僅保留底線與 `outline: none`，並利用 `:focus` 結合 `transition: border-color`，實作點擊時底線優雅由灰轉紫的滑順視覺。
- **滿版分隔線技巧**：在 `.form-top hr` 中巧妙運用 `margin-left: -24px` 與 `width: calc(100% + 48px)` 的組合技，打破外層 Padding 限制，實現與卡片邊緣完美切齊的滿版水平線。

### 🛠 使用技術

- **HTML5**：`<form>`, `<input>`, `<select>`, `<optgroup>`, `<main>`, `<section>` 語意化架構
- **CSS3**：Flexbox 直式佈局、顏色過渡（Transition）、盒模型計算（`calc()`）、負邊距應用（Negative Margin）、陰影效果（Box Shadow）
- **JavaScript (ES6+)**：DOM 節點選取、群組事件監聽（`addEventListener`）、元素樣式動態切換、表單狀態控制

### ⚠️ 版權聲明 (Disclaimer)

- 本專案僅為 UI/UX 切版練習，**不具備**任何資料儲存或傳輸功能。
- 本網頁並非 Google 官方表單，請勿在此輸入身分證字號、密碼等真實個資。
- 介面設計與 Google 品牌標誌之版權皆歸原公司 (Google LLC) 所有。
- 若有任何安全性或侵權疑慮，請連繫本人，將第一時間配合移除。
