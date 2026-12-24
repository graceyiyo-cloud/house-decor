# 小屋日和

裝潢房子室內與室外的 3D 網頁遊戲（手機、電腦皆可，可安裝成 PWA）。電腦上直接點兩下 `index.html` 就能玩。

線上版：https://graceyiyo-cloud.github.io/house-decor/（push 到 main 自動更新）

## 功能
- 格局：房間、牆、矮牆、欄杆、柵欄、樹籬、陽台、樓梯、柱子、拆除；最多 3 層樓
- 門窗、牆面、地板、屋頂：各種款式，都能換色
- 家具與庭院：移動、旋轉、換色、複製；小物會自動放到桌面上，掛飾會貼齊牆面
- 白天／黃昏／夜晚、走進去參觀、拍照、復原／重做
- 多間房子存在瀏覽器 localStorage（`house-decor.v1`），可匯出／匯入 JSON

## 開發
- `npm install` 後 `npm run build`，把 `src/` 打包成 `app.js`（改完 `src/` 一定要重新打包）
- `src/model.js` 資料與編輯規則、`house.js` 牆／地板／屋頂幾何、`openings.js` 門窗、`items.js` 家具、`finish.js` 花樣與色票、`templates.js` 範本、`main.js` 場景與介面
- 新增家具：在 `items.js` 的 `ITEMS` 加一筆即可，縮圖自動產生
- 發布新版時把 `sw.js` 的快取版本號加一

使用 three.js（MIT）、Lucide 圖示（ISC）、粉圓字型（Google Fonts，離線時改用系統字型）。
