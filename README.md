# FORM & FLOW 學員訓練評估表

繁體中文、手機友善的健身教練學員資料表單，使用純 HTML、CSS 與 JavaScript 製作，無需安裝相依套件。

## 使用方式

直接在瀏覽器開啟 `index.html`。完成必填欄位並送出後，表單會在本機下載一份 JSON 資料檔，供學員自行交給教練。

目前沒有連接伺服器或資料庫；表單資料不會上傳、傳送或儲存在網站上。

## GitHub Pages 部署

`.github/workflows/deploy-pages.yml` 會在推送至 `main` 時自動部署。請先到 repository 的 **Settings → Pages**，將 **Build and deployment → Source** 設為 **GitHub Actions**。部署完成後，可在同一頁面查看網站網址。
