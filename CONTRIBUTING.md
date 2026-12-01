# 貢獻指南

## 修改資料

- 媒介資料維持固定 schema，`id` 穩定且唯一；`layers` 使用 `{ id, name, detail }` 物件。
- 協定資料使用固定欄位：`id`、`label`、`name`、`category`、`layer`、`how`、`sequence`、`details`。補充資訊統一使用 `{ label, value }`，不要為單一協定新增 UI 專屬分支。
- 每個有實體剖面的媒介都要在 `device-drawings.js` 有對應 SVG。
- 重要名詞首次出現時寫全名；區分概念示意與可實際執行的行為。
- 專業名詞表資料採 `{ id, term, english, category, definition, links }`，每個條目都要連到有效的頁面索引目的地。
- 介面與文件用語請依 `docs/terminology.md` 校對；`taiwanizer` 與 `taiwan-md` 僅作次要參考，任何詞語調整都需人工依語境確認。

## 修改介面

- 優先使用 `assets/css/tokens.css` 的角色 Token，避免元件自行引入一套色彩或間距。
- 保持觸控／鍵盤操作、可見焦點、ARIA 狀態、對比度與 `prefers-reduced-motion` 支援。
- 不新增外部字型、圖示 CDN 或前端依賴；若需求真的需要，請在 PR 說明原因及維護成本。

## 提交前驗證

```bash
npm run validate
python -m http.server 8080
```

在瀏覽器確認媒介剖面、協定鍵盤切換、Range／Token／並行下載、瓶頸控制、備份檢查清單、名詞搜尋／篩選／頁面索引與行動版導覽。
