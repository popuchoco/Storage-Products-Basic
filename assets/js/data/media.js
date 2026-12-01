export const media = [
  {
    "category": "磁性媒介",
    "id": "tape",
    "era": "1950s → 現在",
    "mark": "TAPE",
    "title": "磁帶",
    "english": "Magnetic tape",
    "summary": "磁頭讀寫磁性塗層；容量大、成本低，但多為循序存取。",
    "copy": "位元以磁性方向或磁通轉換編碼在長條磁帶上。讀寫頭與磁帶接觸或近接；想讀取較後面的資料，必須先定位並捲帶，因此常用於長期備份與封存。",
    "write": "磁頭改變磁性排列",
    "access": "循序定位",
    "layers": [
      {
        "id": "tape-layer-1",
        "name": "磁帶表層",
        "detail": "磁性顆粒記錄資料"
      },
      {
        "id": "tape-layer-2",
        "name": "基膜",
        "detail": "提供帶材支撐"
      },
      {
        "id": "tape-layer-3",
        "name": "磁頭與導帶機構",
        "detail": "控制讀寫、張力與定位"
      },
      {
        "id": "tape-layer-4",
        "name": "磁帶機控制器",
        "detail": "編碼、緩衝與錯誤校正"
      }
    ],
    "caption": "資料沿帶長排列；定位到目標區段後才開始讀寫。",
    "note": "適合冷資料與大規模備份；隨機存取與頻繁改寫並非強項。"
  },
  {
    "category": "磁性媒介",
    "id": "hdd",
    "era": "1956 → 現在",
    "mark": "HDD",
    "title": "傳統硬碟",
    "english": "Hard Disk Drive",
    "summary": "旋轉碟片、磁頭與致動器協同定位磁軌與磁區。",
    "copy": "硬碟把資料寫在高速旋轉的磁性碟片上。致動器移動讀寫頭到目標磁軌，磁頭改變或感測表面磁化狀態；控制器將邏輯區塊映射到實際位置並處理錯誤更正。",
    "write": "改變碟片表面磁化狀態",
    "access": "磁頭尋道 + 旋轉等待",
    "layers": [
      {
        "id": "hdd-layer-1",
        "name": "主機介面",
        "detail": "SATA / SAS 傳遞區塊命令"
      },
      {
        "id": "hdd-layer-2",
        "name": "控制器與快取",
        "detail": "排程、錯誤校正、快取"
      },
      {
        "id": "hdd-layer-3",
        "name": "致動器 + 讀寫頭",
        "detail": "沿磁軌尋道並感測磁場"
      },
      {
        "id": "hdd-layer-4",
        "name": "磁性碟片",
        "detail": "旋轉表面儲存資料磁區"
      }
    ],
    "caption": "一個 I/O 要等待磁頭尋道與碟片旋轉抵達目標位置。",
    "note": "斷電不會像 DRAM 一樣立即失去資料；但震動、磨耗與機械故障仍需納入備份風險。"
  },
  {
    "category": "磁性媒介",
    "id": "floppy",
    "era": "1970s → 2000s",
    "mark": "FD",
    "title": "磁片",
    "english": "Floppy Disk",
    "summary": "可彎曲的磁性圓盤裝在外殼中，由磁頭接觸表面讀寫。",
    "copy": "軟碟（磁片）把磁性材料塗佈在可彎曲的圓盤上。磁片旋轉時，讀寫頭沿磁軌移動；磁片與磁碟機的機械結構一起，限制了容量、速度與可靠性。",
    "write": "磁頭磁化磁軌上的區段",
    "access": "磁軌 + 磁區",
    "layers": [
      {
        "id": "floppy-layer-1",
        "name": "硬殼或保護套",
        "detail": "防塵、維持形狀"
      },
      {
        "id": "floppy-layer-2",
        "name": "磁性塗層",
        "detail": "圓盤表面承載磁化資料"
      },
      {
        "id": "floppy-layer-3",
        "name": "滑片 / 開口",
        "detail": "讓磁頭接觸盤面"
      },
      {
        "id": "floppy-layer-4",
        "name": "磁碟機磁頭",
        "detail": "定位磁軌並讀寫訊號"
      }
    ],
    "caption": "可移除式磁性媒介，讀寫頭在磁碟機內與盤面協作。",
    "note": "今日多作為歷史媒介；軟碟不等於硬碟，兩者都用磁性記錄但機構與密度差異很大。"
  },
  {
    "category": "快閃記憶體裝置",
    "id": "ssd",
    "era": "1980s → 現在",
    "mark": "SSD",
    "title": "固態硬碟",
    "english": "Solid-State Drive",
    "summary": "NAND Flash、控制器與 FTL 將邏輯位址映射到實體頁面。",
    "copy": "SSD 以 NAND Flash 儲存電荷狀態。控制器把主機的邏輯位址透過 Flash Translation Layer（FTL）映射到 NAND 頁面；讀取通常按頁進行，而抹除以更大的區塊為單位，並由韌體處理磨耗平均與錯誤更正。",
    "write": "在 NAND 儲存單元寫入電荷狀態",
    "access": "電子式位址映射",
    "layers": [
      {
        "id": "ssd-layer-1",
        "name": "主機介面",
        "detail": "SATA / NVMe 傳遞命令"
      },
      {
        "id": "ssd-layer-2",
        "name": "SSD 控制器",
        "detail": "排程、ECC、磨耗平均"
      },
      {
        "id": "ssd-layer-3",
        "name": "FTL 映射表",
        "detail": "邏輯區塊 → 實體頁面"
      },
      {
        "id": "ssd-layer-4",
        "name": "NAND Flash",
        "detail": "頁面寫入；區塊抹除"
      }
    ],
    "caption": "主機看到連續區塊，控制器在內部管理分散的 NAND 頁面。",
    "note": "NAND 通常不能像覆寫 RAM 一樣原位反覆改寫；控制器需要搬移有效資料、回收區塊。"
  },
  {
    "category": "快閃記憶體裝置",
    "id": "usb",
    "era": "2000s → 現在",
    "mark": "USB",
    "title": "USB 隨身碟",
    "english": "USB Flash Drive",
    "summary": "常見組合是 USB 控制器加 NAND Flash，插上即透過 USB 傳輸。",
    "copy": "常見的 USB 隨身碟不是另一種記憶原理，而是把 USB 介面、控制器和 NAND Flash 裝在小型裝置裡。主機送出區塊讀寫命令，控制器再管理實際 Flash 儲存位置。",
    "write": "由內部控制器管理 NAND 寫入",
    "access": "隨插式區塊裝置",
    "layers": [
      {
        "id": "usb-layer-1",
        "name": "USB 插頭與 PHY",
        "detail": "USB 裝置連線與傳輸"
      },
      {
        "id": "usb-layer-2",
        "name": "裝置控制器",
        "detail": "USB 命令、錯誤校正"
      },
      {
        "id": "usb-layer-3",
        "name": "Flash Translation Layer",
        "detail": "邏輯磁區與實體 Flash 映射"
      },
      {
        "id": "usb-layer-4",
        "name": "NAND Flash",
        "detail": "儲存資料電荷狀態"
      }
    ],
    "caption": "小型外殼內仍有控制器與非揮發性儲存晶片。",
    "note": "「USB disk」也可能指 USB 外接硬碟；這裡的隨身碟指常見 USB Flash Drive。"
  },
  {
    "category": "快閃記憶體裝置",
    "id": "card",
    "era": "1990s → 現在",
    "mark": "CARD",
    "title": "記憶卡",
    "english": "Memory Card",
    "summary": "SD、microSD 等卡片，將 Flash 與控制電路裝入可移除媒介。",
    "copy": "記憶卡的核心多為 NAND Flash，另外包含控制器、接點與卡片規格定義的命令介面。相機或手機透過卡片介面讀寫；卡片小、易攜，但容量、速度等級與控制器品質因型號而異。",
    "write": "控制器管理 NAND 寫入",
    "access": "卡片介面 / 區塊存取",
    "layers": [
      {
        "id": "card-layer-1",
        "name": "接點與卡片介面",
        "detail": "SD / microSD 命令與匯流排"
      },
      {
        "id": "card-layer-2",
        "name": "卡片控制器",
        "detail": "位址轉換、錯誤管理"
      },
      {
        "id": "card-layer-3",
        "name": "NAND Flash 晶片",
        "detail": "頁面寫入、區塊抹除"
      },
      {
        "id": "card-layer-4",
        "name": "卡片封裝",
        "detail": "保護晶片並提供可移除接點"
      }
    ],
    "caption": "卡片是介面、控制器、封裝與 Flash 的整合，不是 NAND 的同義詞。",
    "note": "速度等級是規格化的最低持續寫入能力分類；選卡還需確認主機支援與工作負載。"
  },
  {
    "category": "儲存伺服器",
    "id": "storage",
    "era": "1990s → 現在",
    "mark": "SERVER",
    "title": "儲存伺服器",
    "english": "Storage Server",
    "summary": "通用伺服器接上磁碟陣列，提供檔案、區塊或物件服務。",
    "copy": "儲存伺服器是更廣義的系統：伺服器硬體、作業系統、儲存控制器、磁碟或 Flash，再加上檔案系統、RAID 或儲存軟體。它可提供網路檔案共享，也能提供區塊裝置或物件 API。",
    "write": "I/O 經控制器、檔案系統與儲存層",
    "access": "檔案 / 區塊 / 物件均可",
    "layers": [
      {
        "id": "storage-layer-1",
        "name": "使用者端協定",
        "detail": "SMB / NFS / iSCSI / S3 API"
      },
      {
        "id": "storage-layer-2",
        "name": "伺服器作業系統",
        "detail": "權限、快取、檔案系統"
      },
      {
        "id": "storage-layer-3",
        "name": "儲存控制層",
        "detail": "RAID、池化、快照"
      },
      {
        "id": "storage-layer-4",
        "name": "磁碟櫃與媒介",
        "detail": "HDD / SSD / NVMe 等"
      }
    ],
    "caption": "伺服器不等於單一媒介；軟體與硬體層共同提供儲存服務。",
    "note": "RAID 可以改善可用性或效能，但不是獨立備份；錯誤刪除或勒索仍可能同步影響陣列。"
  },
  {
    "category": "網路儲存設備",
    "id": "nas",
    "era": "2000s → 現在",
    "mark": "NAS",
    "title": "網路儲存",
    "english": "Network Attached Storage",
    "summary": "NAS 專注於網路檔案服務，常見 SMB / NFS 共享資料夾。",
    "copy": "NAS 通常是專用或精簡型儲存設備，內含處理器、作業系統、磁碟與網路服務。使用者端用檔案協定掛載共享目錄；NAS 再把檔案操作交給檔案系統與媒介。與「儲存伺服器」相比，NAS 著重用途與檔案共享形式。",
    "write": "網路檔案操作落到本機儲存",
    "access": "LAN 檔案共享",
    "layers": [
      {
        "id": "nas-layer-1",
        "name": "使用者端與 LAN",
        "detail": "筆電、工作站、網路"
      },
      {
        "id": "nas-layer-2",
        "name": "檔案服務",
        "detail": "SMB / NFS 權限與共享"
      },
      {
        "id": "nas-layer-3",
        "name": "NAS 系統",
        "detail": "作業系統、檔案系統、快照"
      },
      {
        "id": "nas-layer-4",
        "name": "磁碟與控制器",
        "detail": "多顆 HDD / SSD 組成儲存池"
      }
    ],
    "caption": "網路上的共用資料夾，背後仍是本機檔案系統與實體媒介。",
    "note": "NAS 不是備份的同義詞。若只有 NAS 一份副本，它仍可能遭遇硬體故障、誤刪或惡意加密。"
  },
  {
    "category": "雲端服務",
    "id": "cloud",
    "era": "2000s → 現在",
    "mark": "CLOUD",
    "title": "雲端服務",
    "english": "Cloud Storage",
    "summary": "資料寫入遠端資料中心，由服務商管理複寫、擴充與存取 API。",
    "copy": "「雲端」不是一台漂浮的硬體，而是透過網路使用的遠端儲存服務。資料會進入服務商的伺服器與儲存系統，背後可能採用複寫、分散式區塊或物件儲存；使用者透過同步使用者端或 API 操作。",
    "write": "API / 使用者端將資料傳至遠端服務",
    "access": "遠端服務 / 物件或檔案 API",
    "layers": [
      {
        "id": "cloud-layer-1",
        "name": "本機 App / SDK",
        "detail": "檔案同步、HTTPS API"
      },
      {
        "id": "cloud-layer-2",
        "name": "網路與驗證",
        "detail": "TLS、身分與權限 Token"
      },
      {
        "id": "cloud-layer-3",
        "name": "雲端儲存服務",
        "detail": "命名空間、版本、複寫"
      },
      {
        "id": "cloud-layer-4",
        "name": "資料中心媒介",
        "detail": "分散式 HDD / SSD / 磁帶"
      }
    ],
    "caption": "服務抽象化了設備位置，但資料最後仍落在實體資料中心媒介。",
    "note": "同步不等於備份。雲端副本要能抵抗誤刪，應確認版本保留、刪除保護與帳號復原流程。"
  }
];
