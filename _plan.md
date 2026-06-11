# _plan.md — 國立臺北科技大學附屬桃園農工高級中等學校(tyai.tyc.edu.tw)反向工程計畫

> 目標:產出「下游工程師照做就能近乎 100% 還原」的復刻規格
> 來源:首頁全屏截圖(01-homepage-full.png, 1.9MB)+ og:image(02-og-image.png, 24KB)+ theme.css(9KB)+ theme-cmgshtp.css(19KB)
> 信心標記:[O]=已觀察 / [I]=推斷 / [?]=未知

---

## 4 旋鈑決定(關鍵決策)

### 旋鈑 1:範圍鎖定 — 只還原首頁,其他頁面做佔位
- 結論:本次只 reverse `https://www.tyai.tyc.edu.tw/nss/p/index` 首頁 1 頁,不做 9 個一級選單各自子頁
- 理由:[O] 已截圖 1 張全屏,5 欄式布局、9 個模組都已觀察到,單頁規格已足夠下游還原框架
- 信心:[O]

### 旋鈑 2:技術棧推測走「校園 CMS 佈景主題」路線,不做「純 Next.js 重寫」誤解
- 結論:本案原始系統是**校園佈景管理系統 + NSS 模組架構**(從 CSS class `nav-Vertical / ct-table / .theme / .navbar` + HTML ID `#main_top / #left / #middle / #main_right / #main_bottom` 推斷),非自製網站
- 還原目標:用 **Next.js 14 App Router + Tailwind CSS** 重新實作「視覺外觀 + 資料結構」,**不還原**原 CMS 後台邏輯(那個是 iead/校園佈景系統的內部實作,rebuild 沒意義)
- 信心:[I 80%] — CSS 命名高度吻合臺灣校園佈景主題(筆者見過 iead / cmstp / nsscms 系列),但**未抓到 HTML 原始碼**確認後端框架,**嚴格說是 50-80%**

### 旋鈑 3:資料模型只推 3 個核心實體(公告 / RSS 影音 / 導航),不推後端 DB schema
- 結論:從首頁觀察,實體只有 3 個:**公告(Announcement)**、**影音(Youtube 嵌入)**、**導航(Navigation)**。其餘(校務、行政、升學)是**子頁內容**,首頁只露出區塊標題
- 不推原系統後端 DB(因為是 CMS、不開放 schema),**只定義前端 Next.js 需要的 TypeScript interface**
- 信心:[O] 實體邊界 / [I] 欄位定義

### 旋鈑 4:驗收標準 = 「視覺截圖比對 + 8 個模組都跑得起來」,不做功能等價
- 結論:驗收 = `localhost:3000` 開首頁後,**5 欄布局正確 + 9 個模組都有內容 + RWD 三斷點(≥992 / 768-991 / <768)正常**。不做原系統登入、表單送出的功能等價(那是 CMS 內部功能)
- 信心:[O]

---

## 釐清後的問題邊界(一句話結論)

> **「還原 tyai.tyc.edu.tw 首頁的視覺外觀 + 9 個內容模組的資料結構 + RWD 行為,讓下游 Next.js 工程師照 04-rebuild-checklist 就能 90%+ 復刻;不還原原 CMS 後台、不還原子頁內容、不還原登入/表單功能。」**

---

## 觀察到的事實(從截圖 + CSS)

- [O] **校名**:國立臺北科技大學附屬桃園農工高級中等學校(The Affiliated Taoyuan Agricultural & Industrial Senior High School of National Taipei University of Technology) — 從 header logo 文字直接讀到
- [O] **網址路徑**:`/nss/p/index` — 「nss」= 校園佈景主題系列(NSS School Site)的標準路徑前綴
- [O] **5 欄式布局**(從 CSS 觀察):`#main_top / #left / #middle / #main_right / #main_bottom` 是該佈景主題的固定 layout
- [O] **9 個內容模組**(從截圖觀察):
  1. 校園公告(列表+分類 tab)
  2. 招生專區(側邊欄)
  3. 115 學年度工業類技藝競賽(側邊欄焦點)
  4. 學校行事曆(側邊欄)
  5. 其他連結(側邊欄)
  6. 影音(YouTube 嵌入)
  7. 校園影會(Youtube 嵌入,目前看起來空白)
  8. 更多校園影會(底部大列表)
  9. 跑馬燈橫幅(「113年全國高級中等學校木棒聯賽」)
- [O] **主色系**(從 theme-cmgshtp.css 觀察):
  - navbar 深藍 `#13438D`
  - hover 青綠 `#00ad8f` / 強調青 `#05BCE9`
  - footer 深海軍藍 `#10335B`
  - 模組底色 淺霧藍 `#f2f7f9`
  - module 卡片 純白 + `box-shadow: 0 0 15px rgba(0,0,0,0.1)` + `border-radius: 8px`
- [O] **第三方元件**:
  - 計數器(footer 顯示「1129873」瀏覽人次,「48」今日瀏覽) — 推測是校園佈景主題的計數器模組
  - YouTube 嵌入(影音區塊)
  - 電話 / 傳真 / 地址(footer 聯絡資訊)
  - Email(email link)
- [O] **OG 圖**:校徽(梅花 + 紅色齒輪 + 綠色樹葉花環 + 梅花形校徽標記)

---

## 未涵蓋的 4 個視角(只列清單、不展開,8 視角完整方法論見 reverse-engineer-methodology)

- **視角 3:資料流** — [?] 未追到原系統 API,跳過
- **視角 4:狀態機** — [?] CMS 內部狀態,rebuild 無關,跳過
- **視角 6:安全邊界** — [?] 無登入需求,跳過
- **視角 8:錯誤處理鏈** — [?] 靜態呈現頁,跳過

---

## 檔案結構(本次要產的)

```
/home/hoonsoropenclaw/permanent-projects/tyai-clone/
├── _plan.md                      ← 本檔
├── analysis/
│   ├── 01-tech-stack.md          ← 技術棧推測(15-30 行)
│   ├── 02-page-structure.md      ← 9 區塊拆解
│   ├── 03-data-model.md          ← 3 實體 TypeScript interface
│   ├── 04-rebuild-checklist.md   ← Next.js component tree + 工時
│   └── 05-screenshots/           ← 既有截圖(已備)
```

---

_L3 抽象教訓(本 session 適用,不入 MEMORY):_
- _校園網站 reverse 時,CSS 命名(`nav-Vertical / ct-table / .theme-cmgshtp`)是辨識佈景主題家族的關鍵 fingerprint,比 HTML 標籤更穩_
- _5 欄 ID(`#main_top / #left / #middle / #main_right / #main_bottom`)是 iead/nss 系列的固定 layout signature_
