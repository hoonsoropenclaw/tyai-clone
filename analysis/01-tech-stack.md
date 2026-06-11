# 01-tech-stack.md — 技術棧推測

> 來源:首頁截圖 + theme.css + theme-cmgshtp.css + URL 結構
> 信心:[O]=已觀察 / [I]=推斷 / [?]=未知

## 一、原始系統(tyai.tyc.edu.tw 本身)

| 層 | 推測 | 證據 | 信心 |
|---|------|------|------|
| 後端 CMS | 校園佈景主題管理系統(iead / nsscms / cmstp 系列) | URL `/nss/p/index`、CSS 命名 `nav-Vertical / ct-table`、HTML ID `#main_top / #left / #middle / #main_right / #main_bottom` 是該系列固定 layout | [I 80%] |
| 後端語言 | PHP(該系列 99% 案例) | 命名慣例 | [I 70%] |
| 前端渲染 | 服務端渲染(SSR) + jQuery 加強 | 從 `.fontsize` button 用 JS 切字級、`dropdown` 用 `:hover` CSS + JS `.active` 切換、計數器非靜態 | [I 80%] |
| CSS 框架 | Bootstrap 4(從 `.nav-tabs / .breadcrumb-item / .table-striped / .dropdown` 等 class 推測) | `.breadcrumb-item + .breadcrumb-item::before` 偽元素 border 切角、`.table-striped tbody tr:nth-of-type(odd)` | [I 85%] |
| 字型 | 系統字型(`font-family: inherit`、未見 Google Fonts 引入) | 截圖視覺 | [O] |
| 第三方 | YouTube embed、Google Analytics(推測)、計數器(校園佈景主題內建) | 截圖可見 YouTube 區塊、footer 有計數器 | [O] 影音 / [I] GA |
| 部署 | 教育部校園網站代管(tyc.edu.tw = 桃園市) 或 自架 + 桃園市教育網路中心 | 從網域 `.tyc.edu.tw`(桃園市各級學校免費網域) | [I 80%] |
| HTTPS | 有 | 截圖來源 URL 是 https | [O] |

## 二、還原目標(下游 Next.js 重作)

| 層 | 採用 | 理由 |
|---|------|------|
| Framework | **Next.js 14+ App Router** | 伺服器元件 + RSC 適合靜態呈現頁、可未來接 API 擴充 |
| 語言 | **TypeScript strict** | 公告 / RSS / 導航都有型別需求,strict 模式能擋住資料缺漏 |
| 樣式 | **Tailwind CSS 3.x** | 一次設定色彩 token(`#13438D / #00ad8f / #05BCE9 / #f2f7f9`)+ RWD prefix 就齊全 |
| 內容來源 | **MDX 或 local JSON** | 公告/RSS 範例資料小、本機編輯,暫不接 headless CMS |
| 字型 | 沿用系統字型 | 與原站視覺一致(可選:`font-sans` 用 Inter 或 Noto Sans TC) |
| Icons | `lucide-react` | 漢堡 / 箭頭 / 搜尋 icon 輕量 |
| RWD | 三斷點(≥992 / 768-991 / <768) | 對應原站 CSS 的 `@media` 設定 |
| 影音 | YouTube `<iframe>` embed | 沿用原站方式 |
| 計數器 | **不還原**(靜態呈現頁沒有計數需求) | — |

## 三、識別 fingerprint(下次看到類似網站可秒判)

- `.nav-Vertical` class → iead/校園佈景系列 ✅
- `ct-table` 前綴(校園主題的 table style)✅
- `.theme-bg` + `.module` + `border-radius: 8px` + `box-shadow: 0 0 15px rgba(0,0,0,0.1)` ✅
- `#main_top / #left / #middle / #main_right / #main_bottom` 5 欄 ID ✅
- 主色 `#13438D`(深藍)+ `#00ad8f`(青綠) + `#05BCE9`(強調青) ✅
- 計數器在 footer(校園佈景主題特徵)✅
- 計數器右側還有「1129873」瀏覽人次 + 「48」今日瀏覽 ✅
