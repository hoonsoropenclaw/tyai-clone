# 03-data-model.md — 資料模型推測

> 來源:首頁截圖(公告 / 影音 / 影會 / 招生榮譽 / 校別篩選 tab / 行事曆)
> 信心:[O]=已觀察 / [I]=推斷 / [?]=未知
> 用途:給 Next.js 用 — 用 TypeScript interface + 範例 JSON 寫死即可,暫不接 headless CMS

## 實體 1:Announcement(公告) — 區塊 6 [O]

```ts
interface Announcement {
  id: string;                  // 唯一識別 [I:推測用於路由 /nss/p/news/<id>]
  title: string;               // 標題 [O:截圖可見]
  unit: string;                // 發布單位 [O:截圖可見,例:教務處 / 學務處 / 總務處]
  date: string;                // 發布日期 (ISO 8601) [O:截圖為 2026/06/11 格式]
  category: AnnouncementCategory;  // 校別分類 [O:截圖可見 6 個 tab]
  isSticky?: boolean;          // 是否置頂 [I:從排序推測]
  isNew?: boolean;             // 是否顯示 NEW 標籤 [I:從截圖左側黃色小圖示]
  excerpt?: string;            // 摘要(列表用) [I:用於 SEO meta]
  content?: string;            // 內文(只有詳情頁用) [I:首頁不展開]
  attachments?: Attachment[];  // 附件 [I:典型 CMS 都有]
}

type AnnouncementCategory =
  | 'all'           // 全部
  | 'junior'        // 國中部
  | 'commerce'      // 高商部
  | 'senior'        // 高中部
  | 'continuing'    // 進修部
  | 'other';        // 其他
```

**資料量**:[O] 至少 20+ 筆可見,首頁每頁 10 筆,共 5+ 頁

## 實體 2:Honor(招生榮譽) — 區塊 7 [O]

```ts
interface Honor {
  id: string;
  title: string;               // 標題 [O:例「115學年度...Cool English...」]
  unit: string;                // 單位 [O:教務處等]
  date: string;                // 日期 [O:2026/05/28 格式]
  category: HonorCategory;     // 分類 [O:6 個 tab]
}

type HonorCategory =
  | 'all'           // 全部
  | 'admission'     // 升學
  | 'skill'         // 實技
  | 'competition'   // 競賽
  | 'sports'        // 體育
  | 'department';   // 群科
```

**資料量**:[O] 至少 5+ 筆可見,首頁 5 筆/頁,2 頁

## 實體 3:Video(影音 / 影會) — 區塊 8 + 9 [O]

```ts
interface Video {
  id: string;
  title: string;               // 標題 [O:例「北科附工校園影像」]
  youtubeId: string;           // YouTube video ID [I:從 embed 推]
  thumbnailUrl: string;        // 縮圖 URL [I:YouTube 自動產生]
  publishedAt: string;         // 發布日期 [O:2026/03/11 格式]
  unit: string;                // 發布單位 [O:圖書組 / 教務處 / 等]
  category: 'gallery' | 'video'; // 影會 / 影音 [I:從首頁兩個區塊分類]
  featured?: boolean;          // 是否上區塊 8(影音 2x2 grid) [I]
}
```

**資料量**:[O] 89 筆,分 9 頁,每頁 4 筆(grid)或更多(列表)

## 實體 4:Navigation(導航) — 全頁 [O]

```ts
interface NavItem {
  id: string;                  // 識別
  label: string;               // 顯示文字 [O]
  href: string;                // 連結 [O]
  order: number;               // 排序 [I]
  parentId?: string;           // 父節點(navbar 二層選單) [O:navbar 有 hover 下拉]
  icon?: string;               // icon name (lucide-react) [I:側邊有用 icon]
  isExternal?: boolean;        // 是否外部連結 [I:有連結到 iead / 教育部等]
}
```

**實際觀察到的 8 個一級選單** [O]:
1. 關於我們(子選單未截到)
2. 行政
3. 教務
4. 學務
5. 總務
6. 實習
7. 輔導
8. 圖書館
9. 學生家長

## 實體 5:SiteConfig(站點全域設定) [O]

```ts
interface SiteConfig {
  schoolName: {
    zh: '國立臺北科技大學附屬桃園農工高級中等學校';
    en: 'The Affiliated Taoyuan Agricultural & Industrial Senior High School of National Taipei University of Technology';
  };
  address: '(32091)桃園市中壢區德育路二段149號';
  phone: string;               // [?:截圖解析度不夠]
  fax: string;                 // [?:同上]
  email: string;               // [?:同上]
  ogImage: '/og-image.png';    // [O]
  theme: {
    primaryBlue: '#13438D';    // [O]
    accentTeal: '#00ad8f';     // [O]
    highlightCyan: '#05BCE9';  // [O]
    footerNavy: '#10335B';     // [O]
    moduleBg: '#f2f7f9';       // [O]
  };
}
```

## 不還原 / 不推測的實體

- [?] **校務系統 / 行政流程** — 內部系統,不在首頁呈現
- [?] **登入帳號 / 密碼雜湊** — 不在範圍
- [?] **校內公告草稿 / 審核流程** — CMS 後台功能,rebuild 不模擬
- [?] **附件檔案儲存路徑** — 首頁未顯示附件細節,推測為靜態檔(`/uploads/<year>/<id>.pdf`)

## 範例資料存放建議

```
/data/
├── announcements.json    # 20-30 筆
├── honors.json          # 10 筆
├── videos.json          # 10-20 筆
├── navigation.json      # 9 個一級 + 各自子選單
└── site-config.json     # 站點全域
```

**驗證日期**:觀察 2026-06-11 / 2026-06-12(從公告日期推測擷取時間)
