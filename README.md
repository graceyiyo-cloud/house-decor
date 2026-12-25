# 小屋日和

裝潢房子室內與室外的 3D 網頁遊戲（手機、電腦皆可，可安裝成 PWA）。電腦上直接點兩下 `index.html` 就能玩。

線上版：https://graceyiyo-cloud.github.io/house-decor/（push 到 main 自動更新）

## 功能
- 房型：八種搭配好的房子（小套房到三層透天厝），可選附家具或空屋，也能從空地開始
- 點房間放大裝潢：整棟畫面點房名或房間，就只看那一間；家具會自動靠牆、圍桌擺好，直接拖就能搬；牆面可整間換或只換一面；陽台、庭院也能點進去
- 格局：房間、牆、矮牆、欄杆、柵欄、樹籬、陽台、樓梯、柱子、拆除；最多 3 層樓
- 門窗、牆面、地板、屋頂：各種款式，都能換色
- 家具與庭院：移動、旋轉、換色、複製；小物會自動放到桌面上，掛飾會貼齊牆面
- 白天／黃昏／夜晚、走進去參觀、拍照、復原／重做
- 畫面停下來約一秒會自動疊出柔和的影子（拍照也是），一動就回到即時畫面；手機夠快時會自動提高清晰度，跟不上就退回
- 多間房子存在瀏覽器 localStorage（`house-decor.v1`），可匯出／匯入 JSON

## 開發
- `npm install` 後 `npm run build`，把 `src/` 打包成 `app.js`（改完 `src/` 一定要重新打包）
- `src/model.js` 資料與編輯規則、`house.js` 牆／地板／屋頂幾何、`openings.js` 門窗、`items.js` 家具清單（造型在 `models/`）、`builder.js` 造型積木、`look.js` 材質紋理與柔和光影、`finish.js` 花樣與色票、`land.js` 庭院地面、`thumbs.js` 選單小圖的排列、`templates.js` 房型、`place.js` 單間自動擺放、`main.js` 場景與介面
- 房間由牆圍出來（`model.js` 的 `spaces()`），名稱存在該樓層的 `n`（`"x,z": "客廳"`）；沒有名稱就依家具猜
- 只挑了房型、還沒動過的房子標記為 `tpl`，再挑別的房型時直接換掉；動過的一律保留
- 紋理全部由程式畫出，沒有下載素材；顏色寫成「材質:顏色」，例如 `wood:#b98f68`、`cloth:C`（`C` 是使用者選的顏色）
- 新增家具：造型寫在 `src/models/`，在 `items.js` 的 `ITEMS` 加一筆，再跑 `tools/thumbs.mjs` 重拍 `img/t-*.webp`（用法寫在檔案開頭）；改了門窗、欄杆、屋頂的造型也要重拍
- `items.js`、`openings.js` 的代號和尺寸會影響已存的房子，只能新增，不要改
- 新增或修改房型：改 `templates.js`，再跑 `tools/covers.mjs` 重拍 `img/` 的選單圖（用法寫在檔案開頭），新檔名要加進 `sw.js`
- 發布新版：`index.html` 的 `?v=` 和 `sw.js` 的 `V` 一起加一

使用 three.js（MIT）、Lucide 圖示（ISC）、粉圓字型（Google Fonts，離線時改用系統字型）。
