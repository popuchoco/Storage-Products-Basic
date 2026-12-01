# 資料的去處

以繁體中文呈現的儲存媒介互動圖譜。從磁帶、磁片、HDD、SSD、USB 隨身碟與記憶卡的物理寫入構造，延伸到 NAS、儲存伺服器與雲端服務，再一路追蹤協定、資料流、Range 下載與 3–2–1 備份。

## 快速開始

需要 Node.js 18+ 執行內建測試；網站本身沒有第三方套件或建置步驟。

```bash
# 從專案根目錄啟動靜態伺服器（ES modules 需要 HTTP origin）
python -m http.server 8080

# 開啟 http://localhost:8080
```

驗證資料結構、區段範圍計算與 JavaScript 語法：

```bash
npm run validate
```

不需執行 `npm install`。網站不發送分析、驗證或下載請求；延伸閱讀只會在使用者點選後開啟外部來源。

## 架構

```text
index.html                       語意化頁面骨架
assets/css/
  tokens.css                     色彩、字型、間距、動態與控制項 Token
  base.css                       全站基礎與無障礙基準
  components.css                 各教學模組與互動元件
  responsive.css                 斷點與 reduced-motion 規則
assets/js/
  app.js                         啟動、目錄驗證與功能組裝
  core/                           DOM、目錄 schema、Range byte math
  data/                           媒介、裝置剖面、協定資料
  features/                       媒介檢視、協定、下載、網路、備份、導覽
tests/                            Node 內建測試
docs/design-system.md             色彩、字體與互動契約
```

互動功能採原生 ES modules，以功能為單位初始化；資料內容集中於 `assets/js/data/`。不使用前端框架、CDN 或遠端字型。

## 內容範圍

- 九種儲存媒介與系統：磁帶、磁片、傳統硬碟、SSD、USB 隨身碟、記憶卡、Storage Server、NAS 與雲端服務。每一項都能切換實體透視剖面與分層拆解。
- SMB / Samba、CIFS、NFS、FTP / FTPS / SFTP、WebDAV、iSCSI：交換順序、用途與部署提醒。
- NAS 資料流、舊式乙太網路碰撞、Wi‑Fi 空中時間與共享瓶頸示意。
- HTTP Range 接續下載、並行分段、ETag / If-Range、Token 授權互動。
- 3–2–1 備份清單與還原演練提示。

所有構造圖都是概念示意，不按比例；下載實驗只模擬標頭與回應，不會真的連線、驗證或存取檔案。

## 維護

新增媒介或協定時，請依據 `assets/js/data/README.md` 的正規化欄位編輯資料，並補上唯一 `id`、完整拆解層或操作步驟。完成後執行 `npm run validate`，再以窄螢幕、鍵盤與減少動態偏好檢視互動。
