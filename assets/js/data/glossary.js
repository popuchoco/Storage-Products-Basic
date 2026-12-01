export const glossary = [
  {
    id: 'magnetic-tape', term: '磁帶', english: 'Magnetic tape', category: '儲存媒介與裝置',
    definition: '以磁性塗層記錄資料的長條帶材。磁帶機依序移動磁帶定位資料，常用於大容量備份與長期封存。',
    links: [{ label: '媒介剖面', href: 'index.html#media' }, { label: '3–2–1 備份', href: 'index.html#backup' }]
  },
  {
    id: 'floppy-disk', term: '磁片', english: 'Floppy disk', category: '儲存媒介與裝置',
    definition: '置於保護外殼中的柔性磁性圓盤，由磁碟機旋轉並以磁頭讀寫；曾是常見的可攜式儲存媒介。',
    links: [{ label: '媒介剖面', href: 'index.html#media' }]
  },
  {
    id: 'hdd', term: '傳統硬碟', english: 'Hard Disk Drive (HDD)', category: '儲存媒介與裝置',
    definition: '以高速旋轉的磁性碟片儲存資料，致動器移動讀寫磁頭到指定磁軌；隨機存取時會受尋道與旋轉延遲影響。',
    links: [{ label: '媒介剖面', href: 'index.html#media' }, { label: '備份路徑', href: 'index.html#backup' }]
  },
  {
    id: 'magnetic-head', term: '磁頭', english: 'Read/Write Head', category: '儲存媒介與裝置',
    definition: '磁帶機、磁片機與硬碟中負責感測或改變磁性訊號的元件。硬碟的磁頭由致動器定位，讀寫時與碟片保持極小間距。',
    links: [{ label: '磁帶、磁片與硬碟剖面', href: 'index.html#media' }]
  },
  {
    id: 'track-sector', term: '磁軌與磁區', english: 'Track & Sector', category: '儲存媒介與裝置',
    definition: '磁碟表面可依同心圓概念分成磁軌，再切分為磁區。現代硬碟也會透過邏輯區塊位址隱藏實體配置細節。',
    links: [{ label: '硬碟剖面', href: 'index.html#media' }]
  },
  {
    id: 'ssd', term: '固態硬碟', english: 'Solid-State Drive (SSD)', category: '儲存媒介與裝置',
    definition: '以 NAND Flash 儲存資料，沒有旋轉碟片或移動磁頭；控制器負責位址映射、錯誤更正與區塊回收。',
    links: [{ label: '媒介剖面', href: 'index.html#media' }]
  },
  {
    id: 'usb-drive', term: 'USB 隨身碟', english: 'USB Flash Drive', category: '儲存媒介與裝置',
    definition: '將 USB 介面控制器與 NAND Flash 組合成可移除儲存裝置；外觀相似的產品在控制器、快閃記憶體與耐用度上可能不同。',
    links: [{ label: '媒介剖面', href: 'index.html#media' }]
  },
  {
    id: 'memory-card', term: '記憶卡', english: 'Memory Card', category: '儲存媒介與裝置',
    definition: '可移除的快閃儲存媒介，例如 SD 與 microSD；卡片內含 Flash 與控制電路，傳輸速度也受卡片規格和主機支援影響。',
    links: [{ label: '媒介剖面', href: 'index.html#media' }]
  },
  {
    id: 'nas', term: '網路儲存', english: 'Network Attached Storage (NAS)', category: '儲存媒介與裝置',
    definition: '連上網路並提供檔案共享服務的專用裝置或系統，常見 SMB 與 NFS；NAS 是系統角色，不是單一儲存媒介。',
    links: [{ label: '媒介剖面', href: 'index.html#media' }, { label: '資料流', href: 'index.html#flow' }]
  },
  {
    id: 'storage-server', term: '儲存伺服器', english: 'Storage Server', category: '儲存媒介與裝置',
    definition: '提供檔案、區塊或物件存取的伺服器系統，可連接多種磁碟、控制器和網路介面；用途比專注檔案共享的 NAS 更廣。',
    links: [{ label: '媒介剖面', href: 'index.html#media' }, { label: '資料流', href: 'index.html#flow' }]
  },
  {
    id: 'cloud-storage', term: '雲端儲存', english: 'Cloud Storage', category: '儲存媒介與裝置',
    definition: '透過網路使用遠端服務商管理的儲存資源。使用者看到的是服務介面，實際資料可能分散在多台設備、機房與複本中。',
    links: [{ label: '媒介剖面', href: 'index.html#media' }, { label: '3–2–1 備份', href: 'index.html#backup' }]
  },
  {
    id: 'nand-flash', term: 'NAND 快閃記憶體', english: 'NAND Flash', category: '儲存媒介與裝置',
    definition: '一種非揮發性記憶體，斷電後仍能儲存資料。NAND 通常以頁面讀寫、以較大的區塊抹除，不能像 RAM 一樣任意原位覆寫。',
    links: [{ label: 'SSD 剖面', href: 'index.html#media' }]
  },
  {
    id: 'nand-page-block', term: 'NAND 頁面與抹除區塊', english: 'Page & Erase Block', category: '儲存媒介與裝置',
    definition: 'NAND 通常以頁面為讀寫單位，但抹除時要處理更大的區塊。這種粒度差異是 SSD 控制器需要搬移有效資料並回收空間的原因之一。',
    links: [{ label: 'SSD 分層拆解', href: 'index.html#media' }]
  },
  {
    id: 'ftl', term: '快閃轉譯層', english: 'Flash Translation Layer (FTL)', category: '儲存媒介與裝置',
    definition: 'SSD 控制器中的映射與管理機制，將主機看到的邏輯區塊位址轉換成 NAND 實體頁面，並協調回收、磨耗平均與錯誤處理。',
    links: [{ label: 'SSD 剖面', href: 'index.html#media' }]
  },
  {
    id: 'wear-leveling', term: '磨耗平均', english: 'Wear Leveling', category: '儲存媒介與裝置',
    definition: 'SSD 控制器分散 NAND 擦寫次數的管理方法，避免少數區塊過早耗損；它會和垃圾回收、寫入放大及預留空間等因素共同影響耐用度。',
    links: [{ label: 'SSD 剖面', href: 'index.html#media' }]
  },
  {
    id: 'ecc', term: '錯誤更正碼', english: 'Error-Correcting Code (ECC)', category: '儲存媒介與裝置',
    definition: '以額外的冗餘資訊偵測並修正一定範圍內資料錯誤的技術；儲存控制器可使用 ECC 協助維持讀取可靠性。',
    links: [{ label: '裝置剖面', href: 'index.html#media' }]
  },
  {
    id: 'controller', term: '控制器', english: 'Controller', category: '儲存媒介與裝置',
    definition: '裝置內負責接收命令、排程媒介操作、搬移資料及回報狀態的電子控制單元；SSD、USB 隨身碟、磁碟機與伺服器都可能有不同層級的控制器。',
    links: [{ label: '裝置剖面', href: 'index.html#media' }, { label: '資料流', href: 'index.html#flow' }]
  },
  {
    id: 'filesystem', term: '檔案系統', english: 'File System', category: '儲存媒介與裝置',
    definition: '管理檔案名稱、目錄、權限與資料配置的結構。檔案協定可在遠端提供這些操作；區塊裝置通常由主機建立或掛載檔案系統。',
    links: [{ label: '協定與資料流', href: 'index.html#protocols' }, { label: '資料流', href: 'index.html#flow' }]
  },
  {
    id: 'smb', term: 'SMB', english: 'Server Message Block', category: '網路協定與資料流',
    definition: '網路檔案共享協定家族，提供連線、身分驗證、目錄與檔案操作、鎖定及權限等功能；現代 Windows 檔案共享主要使用 SMB。',
    links: [{ label: 'SMB / Samba 說明', href: 'index.html#protocols' }]
  },
  {
    id: 'samba', term: 'Samba', english: 'Samba', category: '網路協定與資料流',
    definition: 'Unix 與 Linux 上實作 SMB/CIFS 相容服務的軟體套件。Samba 是 SMB 的實作，不是另一種 SMB 方言。',
    links: [{ label: 'SMB / Samba 說明', href: 'index.html#protocols' }]
  },
  {
    id: 'cifs', term: 'CIFS', english: 'Common Internet File System', category: '網路協定與資料流',
    definition: '常用來指稱早期 SMB 方言及其擴充；不等同於所有現代 SMB 版本，也不應把 CIFS 和 Samba 當成同一概念。',
    links: [{ label: 'SMB / CIFS 說明', href: 'index.html#protocols' }]
  },
  {
    id: 'nfs', term: 'NFS', english: 'Network File System', category: '網路協定與資料流',
    definition: '使用者端透過網路存取遠端檔案系統的協定。它以檔案與目錄操作呈現共享空間，常見於 Unix/Linux 環境。',
    links: [{ label: 'NFS 說明', href: 'index.html#protocols' }]
  },
  {
    id: 'ftp', term: 'FTP', english: 'File Transfer Protocol', category: '網路協定與資料流',
    definition: '傳統檔案傳輸協定，控制連線與資料連線分開；基礎 FTP 本身不加密認證資訊或資料。',
    links: [{ label: 'FTP / FTPS / SFTP 說明', href: 'index.html#protocols' }]
  },
  {
    id: 'ftps', term: 'FTPS', english: 'FTP over TLS', category: '網路協定與資料流',
    definition: '在 FTP 控制和／或資料連線上加入 TLS 保護的方式。它仍是 FTP，連線模式與防火牆設定和 SFTP 不同。',
    links: [{ label: 'FTP / FTPS / SFTP 說明', href: 'index.html#protocols' }]
  },
  {
    id: 'sftp', term: 'SFTP', english: 'SSH File Transfer Protocol', category: '網路協定與資料流',
    definition: '透過 SSH 通道進行檔案操作與傳輸的協定；雖然名稱相近，但它不是 FTP 加上 TLS 的版本。',
    links: [{ label: 'FTP / FTPS / SFTP 說明', href: 'index.html#protocols' }]
  },
  {
    id: 'webdav', term: 'WebDAV', english: 'Web Distributed Authoring and Versioning', category: '網路協定與資料流',
    definition: '擴充 HTTP 以支援遠端檔案與集合的管理，例如建立、移動、複製、鎖定和屬性操作；它不只是一般網頁下載。',
    links: [{ label: 'WebDAV 說明', href: 'index.html#protocols' }]
  },
  {
    id: 'iscsi', term: 'iSCSI', english: 'Internet Small Computer Systems Interface', category: '網路協定與資料流',
    definition: '把 SCSI 區塊命令封裝在 TCP/IP 網路中傳送，讓使用者端看到遠端區塊裝置；其上層檔案系統通常由使用者端管理。',
    links: [{ label: 'iSCSI 說明', href: 'index.html#protocols' }]
  },
  {
    id: 'block-vs-file', term: '區塊與檔案存取', english: 'Block vs. File Storage', category: '網路協定與資料流',
    definition: '區塊存取提供可定址的原始資料區塊，檔案系統由使用者端建立或管理；檔案存取則透過檔名、目錄和檔案操作共享資料。',
    links: [{ label: '協定如何交談', href: 'index.html#protocols' }, { label: '資料流', href: 'index.html#flow' }]
  },
  {
    id: 'tcp-ip', term: 'TCP/IP', english: 'Transmission Control Protocol / Internet Protocol', category: '網路協定與資料流',
    definition: '一組網路通訊協定。IP 負責跨網路定址與轉送封包；TCP 提供有序、具錯誤偵測與重傳機制的位元組串流傳輸。',
    links: [{ label: '資料流', href: 'index.html#flow' }, { label: '協定如何交談', href: 'index.html#protocols' }]
  },
  {
    id: 'network-collision', term: '網路碰撞與頻寬競用', english: 'Collision & Contention', category: '網路協定與資料流',
    definition: '碰撞主要是舊式半雙工共享乙太網路的情境；現代交換式全雙工網路變慢時，更常見原因是共享頻寬、無線空中時間、排隊或壅塞。',
    links: [{ label: '網路瓶頸示意', href: 'index.html#flow' }]
  },
  {
    id: 'http-range', term: 'HTTP Range', english: 'Range Request', category: '資料傳輸與下載',
    definition: 'HTTP 使用者端以 Range 標頭請求表示內容中的一段位元組。伺服器支援並成功回傳部分內容時，常使用 206 Partial Content。',
    links: [{ label: 'Range 與 Token 實驗室', href: 'index.html#range' }]
  },
  {
    id: 'representation', term: '表示內容', english: 'Representation', category: '資料傳輸與下載',
    definition: 'HTTP 資源在特定格式或編碼下呈現的內容。Range 與驗證器針對的是該表示內容，因此壓縮或內容版本變動可能影響範圍與驗證結果。',
    links: [{ label: 'Range 與 Token 實驗室', href: 'index.html#range' }]
  },
  {
    id: 'content-range', term: 'Content-Range', english: 'Content-Range', category: '資料傳輸與下載',
    definition: '回應標頭，說明目前傳回的位元組範圍，以及完整表示內容的總長度；使用者端據此核對片段位置。',
    links: [{ label: 'Range 與 Token 實驗室', href: 'index.html#range' }]
  },
  {
    id: 'http-206', term: '206 部分內容', english: '206 Partial Content', category: '資料傳輸與下載',
    definition: 'HTTP 成功回應狀態碼，表示伺服器依 Range 請求傳回內容的一部分；使用者端仍要確認片段範圍及檔案版本。',
    links: [{ label: 'Range 與 Token 實驗室', href: 'index.html#range' }]
  },
  {
    id: 'etag-if-range', term: 'ETag 與 If-Range', english: 'Entity Tag / If-Range', category: '資料傳輸與下載',
    definition: 'ETag 是表示內容版本的驗證器；If-Range 讓使用者端表達「若版本未變就傳指定範圍」。若驗證器不符，伺服器改傳完整表示內容，避免錯誤拼接新舊版本。',
    links: [{ label: 'Range 與 Token 實驗室', href: 'index.html#range' }]
  },
  {
    id: 'bearer-token', term: 'Bearer Token', english: 'Bearer Access Token', category: '資料傳輸與下載',
    definition: '一種存取憑證：持有者可在授權範圍與有效期限內提出請求。Token 負責身分或權限驗證，不負責指定下載位元組範圍。',
    links: [{ label: 'Range 與 Token 實驗室', href: 'index.html#range' }]
  },
  {
    id: 'resume-download', term: '接續下載', english: 'Resumable Download', category: '資料傳輸與下載',
    definition: '保留已收到的部分資料，重新連線後從下一個位元組繼續請求。可靠接續需要檢查伺服器支援、檔案版本及授權是否仍有效。',
    links: [{ label: '接續下載示意', href: 'index.html#range' }]
  },
  {
    id: 'parallel-download', term: '並行下載', english: 'Parallel Downloading', category: '資料傳輸與下載',
    definition: '把一份內容切成多個範圍，透過多個請求同時傳輸，再依位元組偏移組合。只有在伺服器、網路和儲存端有可用餘裕時才可能加快速度。',
    links: [{ label: '並行下載示意', href: 'index.html#range' }]
  },
  {
    id: 'bandwidth', term: '頻寬與壅塞', english: 'Bandwidth & Congestion', category: '資料傳輸與下載',
    definition: '頻寬描述鏈路可承載的資料速率；壅塞是多股流量競用瓶頸時形成的排隊、延遲或丟包。增加下載連線不會創造新的鏈路容量。',
    links: [{ label: '共享瓶頸示意', href: 'index.html#flow' }, { label: '並行下載', href: 'index.html#range' }]
  },
  {
    id: 'backup-321', term: '3–2–1 備份原則', english: '3-2-1 Backup Rule', category: '備份與可靠性',
    definition: '傳統 3–2–1 原則：保留至少三份資料副本、使用兩種不同儲存媒介，並讓至少一份副本位於異地；再定期測試還原，確認備份可用。',
    links: [{ label: '3–2–1 備份清單', href: 'index.html#backup' }]
  },
  {
    id: 'failure-domain', term: '故障域', english: 'Failure Domain', category: '備份與可靠性',
    definition: '可能因同一個事件而同時失效的一組設備或服務。例如同機兩個資料夾仍可能共用電源、控制器、失竊或勒索軟體風險。',
    links: [{ label: '備份與還原', href: 'index.html#backup' }]
  },
  {
    id: 'restore-test', term: '還原演練', english: 'Restore Test', category: '備份與可靠性',
    definition: '定期從備份實際還原檔案或系統，檢查資料完整性、版本、權限、金鑰與所需時間；只有可還原的副本才算有效備份。',
    links: [{ label: '備份檢查清單', href: 'index.html#backup' }]
  },
  {
    id: 'snapshot', term: '快照', english: 'Snapshot', category: '備份與可靠性',
    definition: '在特定時間點記錄資料狀態的機制。快照可能和原始資料共用同一設備或故障域，通常不能單獨取代異地、離線或獨立備份。',
    links: [{ label: '備份與還原', href: 'index.html#backup' }]
  }
];
