export const protocols = [
  {
    "id": "smb",
    "label": "SMB / Samba",
    "name": "SMB 與 Samba",
    "category": "網路檔案協定，常見於 Windows 與跨平台檔案共享",
    "layer": "應用層檔案服務",
    "how": "使用者端協商 SMB 方言、建立工作階段，再對共享目錄進行開檔、讀寫、鎖定與權限檢查。Samba 是 Unix/Linux 上的 SMB 實作與服務套件。",
    "sequence": [
      "使用者端找到伺服器與共享名稱（例如 team）。",
      "協商版本、驗證身分並連線到共享資源。",
      "將開檔、讀取、寫入等操作轉成 SMB 訊息往返。"
    ],
    "details": [
      {
        "label": "常見用途",
        "value": "跨平台共享資料夾、Windows 檔案伺服器、NAS。"
      },
      {
        "label": "部署提醒",
        "value": "SMB 是協定家族；CIFS 通常指早期 SMB 方言，不代表所有現代 SMB。跨不可信網路應使用適當的傳輸保護與權限設定。"
      }
    ]
  },
  {
    "id": "cifs",
    "label": "CIFS",
    "name": "CIFS",
    "category": "早期 SMB 方言，通用網路檔案系統",
    "layer": "應用層檔案服務",
    "how": "CIFS 一般指 SMB 的一種早期方言，設計目標是以網路存取遠端檔案、資料夾與印表機。如今日常說「CIFS」常是沿用舊名稱，需確認實際連線協商到哪個 SMB 版本。",
    "sequence": [
      "建立連線與工作階段。",
      "驗證使用者並連到共享資源。",
      "以檔案存取訊息讀寫遠端資料。"
    ],
    "details": [
      {
        "label": "常見用途",
        "value": "舊系統、舊設備或泛稱 SMB 網路磁碟。"
      },
      {
        "label": "部署提醒",
        "value": "不要把 CIFS 當成 SMB 3.x 的同義字；精確診斷時看雙方協商的 SMB dialect。"
      }
    ]
  },
  {
    "id": "nfs",
    "label": "NFS",
    "name": "NFS",
    "category": "網路檔案系統，Unix / Linux 生態常用",
    "layer": "應用層檔案服務",
    "how": "使用者端把遠端匯出目錄掛載到本地目錄樹，對檔案與目錄的操作以 NFS 請求傳到伺服器。版本會影響狀態管理、鎖定、身分映射與傳輸選項。",
    "sequence": [
      "伺服器匯出路徑並設定使用者端存取政策。",
      "使用者端掛載匯出目錄，取得可操作的檔案控制代碼。",
      "讀寫請求到伺服器，回應包含資料或狀態。"
    ],
    "details": [
      {
        "label": "常見用途",
        "value": "Unix/Linux 主機間共享目錄、虛擬化與容器工作負載。"
      },
      {
        "label": "部署提醒",
        "value": "確認版本、網路傳輸、身分映射與防火牆設定；NFS 掛載成功不代表所有使用者端看到的權限語意都相同。"
      }
    ]
  },
  {
    "id": "ftp",
    "label": "FTP / FTPS / SFTP",
    "name": "FTP 家族與相似名稱",
    "category": "檔案傳輸協定，三種方式並非同一個協定",
    "layer": "應用層傳輸",
    "how": "FTP 使用控制連線協調操作，檔案資料另走資料連線。FTPS 是在 FTP 上加 TLS。SFTP 則是經由 SSH 的檔案傳輸子系統，與 FTP 無關。",
    "sequence": [
      "FTP：登入後使用命令列舉、取檔或送檔。",
      "FTPS：FTP 控制與資料連線協商 TLS 保護。",
      "SFTP：透過 SSH 通道進行檔案操作與資料傳輸。"
    ],
    "details": [
      {
        "label": "FTP",
        "value": "未加密的 FTP；控制與資料通道分開。"
      },
      {
        "label": "FTPS / SFTP",
        "value": "FTPS = FTP + TLS；SFTP = SSH File Transfer Protocol。"
      },
      {
        "label": "常見用途",
        "value": "FTP / FTPS：既有傳輸整合；SFTP：以 SSH 管理檔案傳輸。"
      },
      {
        "label": "部署提醒",
        "value": "傳統 FTP 不加密。FTPS 有 explicit / implicit 部署差異；SFTP 依賴 SSH 帳號、金鑰與子系統設定。"
      }
    ]
  },
  {
    "id": "webdav",
    "label": "WebDAV",
    "name": "WebDAV",
    "category": "HTTP 擴充，讓網頁伺服器支援遠端編寫與資源管理",
    "layer": "HTTP 應用層",
    "how": "WebDAV 在 HTTP 基礎上增加資源屬性、集合（類似資料夾）、鎖定與編寫方法。使用者端可把伺服器資源以遠端檔案方式管理。",
    "sequence": [
      "使用者端透過 HTTP 方法查詢資源與屬性。",
      "使用 PROPFIND、LOCK、PUT 等方法操作集合與內容。",
      "伺服器回覆 HTTP 狀態碼與資源資料。"
    ],
    "details": [
      {
        "label": "常見用途",
        "value": "協作文件服務、相容使用者端的遠端檔案目錄。"
      },
      {
        "label": "部署提醒",
        "value": "WebDAV 是擴充 HTTP 的檔案協作協定，不等於所有 HTTP 檔案下載端點；仍需 HTTPS、授權與正確權限。"
      }
    ]
  },
  {
    "id": "iscsi",
    "label": "iSCSI",
    "name": "iSCSI",
    "category": "區塊儲存協定，SCSI 命令透過 TCP/IP 傳送",
    "layer": "區塊 / SCSI over TCP",
    "how": "使用者端 initiator 與儲存端 target 建立 iSCSI session，SCSI 命令與資料被封裝為 iSCSI PDU，在 TCP 連線上傳送。遠端 LUN 對主機看起來像區塊裝置，主機自己管理其上的檔案系統。",
    "sequence": [
      "initiator 連上 target 並登入 session。",
      "送出 SCSI 命令讀寫目標 LUN 的區塊。",
      "主機端檔案系統把區塊組織成檔案與目錄。"
    ],
    "details": [
      {
        "label": "常見用途",
        "value": "資料中心區塊儲存、虛擬化主機與 SAN。"
      },
      {
        "label": "部署提醒",
        "value": "同一個可寫 LUN 不應被多台主機任意同時掛載一般檔案系統；需支援叢集的檔案系統或適當鎖定機制。"
      }
    ]
  }
];
