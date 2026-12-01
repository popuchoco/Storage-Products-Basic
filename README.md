# 資料的去處 — 儲存媒介互動圖譜

一頁式、無外部依賴的繁體中文互動網站，介紹儲存媒介、寫入路徑、網路儲存協定、HTTP Range / Token、並行下載與 3–2–1 備份原則。

## 使用方式

直接以瀏覽器開啟 `index.html`，或在專案目錄啟動靜態伺服器：

```bash
python -m http.server 8080
```

接著瀏覽 `http://localhost:8080`。不需要安裝套件或建置流程。

## 互動內容

- 九種媒介與儲存形態：磁帶、磁片、HDD、SSD、USB 隨身碟、記憶卡、Storage Server、NAS、Cloud Storage。
- 每種項目皆有自製 SVG 透視剖面，以及可切換的分層拆解視圖。
- CIFS、SMB / Samba、NFS、FTP / FTPS / SFTP、WebDAV、iSCSI 協定卡片。
- Range 接續下載與並行下載示意，可調整 Range 區段及 Token 狀態。
- 共享頻寬示意、3–2–1 備份檢查清單。

下載及 Token 互動是教學示意，不會產生實際網路請求、驗證或下載。延伸閱讀連結列於網站頁尾。
