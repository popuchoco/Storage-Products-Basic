# 資料的去處｜儲存媒介互動圖譜

> 從看懂資料住在哪裡開始，循序追蹤它如何被寫入、共享、傳輸，最後確認能不能還原。

**專案描述：**以繁體中文循序認識儲存媒介、裝置剖面、網路協定、資料傳輸與 3–2–1 備份的互動式學習網站，並附可搜尋的專業名詞表。

## 這個網站能幫你學會什麼？

從磁帶、磁片、HDD、SSD、USB 隨身碟和記憶卡的寫入原理，走到 NAS、儲存伺服器與雲端服務；再沿著 SMB、NFS、FTP、WebDAV、iSCSI 等協定，追蹤一份資料如何穿過網路、接續下載，最後以備份和還原演練留下退路。

不需要預先具備儲存或網路背景。建議依序學習；名詞表和各段的直接連結也支援按問題跳讀。

## 從入門到精通：建議學習路線

| 階段 | 先回答這個問題 | 建議閱讀與練習 | 完成後你可以 |
| --- | --- | --- | --- |
| **入門：辨認儲存層** | 資料實際住在哪裡？ | [媒介演進與剖面](index.html#media)：切換透視剖面和分層拆解 | 分清磁性媒介、Flash、實體裝置，以及 NAS、伺服器和雲端等系統角色 |
| **基礎：追蹤資料路徑** | 資料如何被讀寫與共享？ | [協定](index.html#protocols) → [資料流](index.html#flow)：比較檔案與區塊存取 | 說明使用者端、協定、網路、儲存服務和媒介如何接力 |
| **進階：分析傳輸** | 下載為什麼中斷、變慢或不能接續？ | [網路瓶頸](index.html#flow) → [Range 與 Token 實驗室](index.html#range) | 解讀 Range、ETag、If-Range、Token、206 回應與並行分段的分工 |
| **精通：設計並驗證** | 故障後，資料真的回得來嗎？ | [3–2–1 備份與檢查清單](index.html#backup)；以[專業名詞表](glossary.html)補足概念 | 規劃不同媒介與異地副本，並提出可執行的還原測試 |

### 整合練習

替一份重要檔案設計完整路徑：選擇媒介與共享方式、指出可能的頻寬或傳輸瓶頸、決定如何接續下載、安排異地副本，再寫下一個實際還原步驟。達成目標不是背完縮寫，而是能解釋選擇、辨認限制，並驗證資料可還原。

## 內容導覽

- **儲存媒介：**磁帶、磁片、傳統硬碟、SSD、USB 隨身碟、記憶卡、儲存伺服器、NAS 與雲端服務；每種媒介皆可檢視剖面和分層。
- **協定：**SMB／Samba、CIFS、NFS、FTP／FTPS／SFTP、WebDAV、iSCSI；說明操作順序、用途，以及檔案與區塊存取的差異。
- **資料流與網路：**使用者端至 NAS 的讀寫路徑、舊式乙太網路碰撞、Wi‑Fi 空中時間及共享瓶頸。
- **下載實驗：**HTTP Range、ETag／If-Range、授權 Token、接續下載與並行下載；調整參數查看示意請求和回應。
- **備份與還原：**3–2–1 原則、故障域、備份檢查清單與還原演練。
- **[專業名詞表](glossary.html)：**43 個名詞，可按中文、英文、縮寫或定義搜尋，並依主題篩選、連回對應章節。

## 快速開始

網站沒有第三方套件或建置步驟。原生 ES modules 需要 HTTP origin；在專案根目錄啟動任一靜態伺服器即可：

```bash
python -m http.server 8080
```

開啟 <http://localhost:8080>。執行測試需要 Node.js 18 或更新版本；不用執行 `npm install`：

```bash
npm run validate
```

## 專案結構

```text
index.html                       主學習圖譜與分段路線
glossary.html                    可搜尋名詞表與頁面索引
assets/css/
  tokens.css                     色彩、字型、間距與動態 Token
  base.css                       全站基礎與無障礙樣式
  components.css                 互動元件與教學模組
  responsive.css                 共用斷點與減少動態設定
  learning-path.css              入門到實務的路線版型
  glossary.css                   名詞表版型
assets/js/
  app.js                         主頁啟動與功能組裝
  core/                           DOM、schema 驗證、Range 計算
  data/                           媒介、協定、剖面圖、名詞目錄
  features/                       各互動模組與頁面行為
tests/                            Node.js 內建測試
docs/
  design-system.md               視覺與互動規範
  terminology.md                  臺灣繁體中文用語與檢查清單
```

採用零依賴原生 ES modules，以穩定 `id` 和共用 schema 管理媒介、協定及名詞資料；卡片、剖面圖、說明與篩選由各自功能模組負責。

## 使用與設計

- 介面支援鍵盤操作、可見焦點、ARIA 狀態、行動版導覽和 `prefers-reduced-motion`。
- 圖示為概念示意，不按比例；下載實驗只呈現請求與回應，不會真的連線、驗證或下載檔案。
- 網站沒有分析、登入或個人資料上傳功能。延伸閱讀只會在使用者點選連結後開啟外部來源。
- 繁體中文介面用語依 [`docs/terminology.md`](docs/terminology.md) 校對；更多視覺與互動原則見 [`docs/design-system.md`](docs/design-system.md)。

## 驗證與貢獻

```bash
npm run validate
python -m http.server 8080
```

新增媒介、協定或名詞前，請先閱讀 [`assets/js/data/README.md`](assets/js/data/README.md) 與 [`CONTRIBUTING.md`](CONTRIBUTING.md)。提交前檢查資料 schema、名詞連結、窄螢幕版面、鍵盤操作及減少動態偏好。

## 授權

除另有標示外，本專案原創程式碼、教學內容、資料與插圖採用 [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) 授權。使用或改作時請依授權標示來源，並以相同或相容條款分享改作；第三方商標、外部連結內容及另有標示的材料不在授權範圍內。完整說明見 [`LICENSE`](LICENSE)。
