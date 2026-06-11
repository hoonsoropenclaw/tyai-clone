# 04-rebuild-checklist.md — Next.js 還原 Checklist

> 目標:給下游工程師照做就能還原 90%+ 視覺與功能
> 信心:[O]=已觀察 / [I]=推斷

---

## §0 環境前置

- [ ] Node.js ≥ 20 LTS
- [ ] pnpm ≥ 9(推薦)或 npm ≥ 10
- [ ] 編輯器:VSCode + Tailwind IntelliSense 套件
- [ ] 螢幕截圖驗證工具(實際裝置或 Chrome DevTools,3 斷點)

---

## §1 專案初始化(預估 30 分鐘)

```bash
pnpm create next-app@latest tyai-clone \
  --typescript --tailwind --app --src-dir \
  --import-alias "@/*" --eslint --no-turbopack
cd tyai-clone
pnpm add lucide-react clsx
```

**Tailwind config** — `tailwind.config.ts` 加 theme 色票:
```ts
theme: {
  extend: {
    colors: {
      'tyai-blue': '#13438D',
      'tyai-teal': '#00ad8f',
      'tyai-cyan': '#05BCE9',
      'tyai-footer': '#10335B',
      'tyai-bg': '#f2f7f9',
    },
  },
}
```

---

## §2 階段拆分(總預估 16-20 小時,單人)

| 階段 | 產出 | 時間 |
|------|------|------|
| A. 基礎 layout | 5 欄骨架 + header + navbar + footer | 2-3 hr |
| B. #main_top 跑馬燈 | 圖片輪播 + RWD | 1-2 hr |
| C. #left 側邊 4 模組 | 5 個側邊卡片(常用連結/招生/技藝/行事曆) | 2 hr |
| D. #middle 校園公告 + 招生榮譽 | 表格 + 6 tab + 分頁 | 3-4 hr |
| E. #middle 影音 + 影會 | YouTube embed + 2x2 grid | 1-2 hr |
| F. #main_bottom 影會列表 | 表格 + 分頁(89 筆) | 2-3 hr |
| G. RWD 三斷點調整 | <992 / 768-991 / <768 | 2 hr |
| H. 靜態優化 + 部署 | next build + Vercel deploy | 1-2 hr |

---

## §3 Component Tree(具體)

```
app/
├── layout.tsx                          [RootLayout + ThemeProvider + 載入 site-config]
├── page.tsx                            [首頁組裝 5 欄]
├── globals.css                         [Tailwind base + 自訂 scrollbar]
├── data/                               [JSON 範例資料]
│   ├── announcements.json
│   ├── honors.json
│   ├── videos.json
│   ├── navigation.json
│   └── site-config.json
└── components/
    ├── layout/
    │   ├── SiteHeader.tsx              [校徽 + 校名 + 登入選單, RWD 漢堡]
    │   ├── SiteNavbar.tsx              [9 個一級 + hover 二層下拉]
    │   ├── SiteFooter.tsx              [校名地址 + 計數器 + 著作權]
    │   └── MainLayout.tsx              [5 欄 grid: #main_top / #left / #middle / #main_right / #main_bottom]
    ├── home/
    │   ├── MainTop.tsx                 [跑馬燈橫幅]
    │   ├── HeroBanner.tsx              [113年木棒聯賽大圖, 含輪播]
    │   ├── LeftSidebar.tsx             [#left 容器,組裝 4 個模組]
    │   ├── AnnouncementList.tsx        [區塊 6 校園公告]
    │   ├── HonorList.tsx               [區塊 7 招生榮譽]
    │   ├── VideoGallery.tsx            [區塊 8 影音 2x2 grid]
    │   ├── VideoFeature.tsx            [區塊 8 校園影會]
    │   ├── MoreVideosList.tsx          [區塊 9 影會列表 89 筆]
    │   └── RightSidebar.tsx            [#main_right 預留,目前空]
    ├── ui/
    │   ├── ModuleCard.tsx              [白底圓角陰影卡片 — 所有模組外殼]
    │   ├── ModuleTitle.tsx             [深藍 + 底線的模組標題]
    │   ├── DataTable.tsx               [表格組件,接 title/unit/date]
    │   ├── TabFilter.tsx               [6 tab 切換,接 category enum]
    │   ├── Pagination.tsx              [< 1 2 3 4 5 >]
    │   ├── SearchBar.tsx               [搜尋 + 下拉]
    │   ├── YouTubeEmbed.tsx            [iframe responsive 16:9]
    │   ├── HamburgerMenu.tsx           [<768px 漢堡]
    │   └── FontSizeButtons.tsx         [header 三顆字級切換]
    └── lib/
        ├── format-date.ts              [2026/06/11 格式]
        └── truncate.ts                 [標題截斷]
```

**約 22 個 component 檔**(不含 ui 子件細拆)+ 1 個 page

---

## §4 Tailwind class 估算(全站)

| 類別 | 數量 | 估算 |
|------|------|------|
| layout (grid/flex/space) | 200-250 行 | 約 30 KB class 總量 |
| typography (text-* size/color) | 100-150 行 | |
| color/bg/border | 80-120 行 | |
| shadow/rounded/padding | 50-80 行 | |
| hover/transition | 40-60 行 | |
| responsive (md:/lg:) | 80-100 行 | |
| **總計** | **550-760 行** class 散落 | 純 class 文字約 20-30 KB |

(以每 component 平均 25-35 行 class 估算)

---

## §5 關鍵實作步驟(有編號)

### A. 基礎 layout(2-3 hr)

1. `app/layout.tsx` 引入 `globals.css` + `SiteHeader` + `MainLayout` + `SiteFooter`
2. `MainLayout.tsx` 用 CSS grid 5 欄:
   ```tsx
   <div className="grid grid-cols-12 gap-3 max-w-[1560px] mx-auto">
     <section id="main_top" className="col-span-12"><MainTop /></section>
     <aside id="left" className="col-span-12 lg:col-span-3"><LeftSidebar /></aside>
     <main id="middle" className="col-span-12 lg:col-span-6">{/* 公告/榮譽/影音 */}</main>
     <aside id="main_right" className="col-span-12 lg:col-span-3"><RightSidebar /></aside>
     <section id="main_bottom" className="col-span-12"><MoreVideosList /></section>
   </div>
   ```
3. `ModuleCard.tsx` 統一外殼:`bg-white rounded-lg shadow-md p-5 m-1`
4. `ModuleTitle.tsx` 標題:`text-tyai-blue text-lg font-semibold border-b-2 border-tyai-blue pl-10`

### B. Header + Navbar(1.5 hr)

5. `SiteHeader.tsx`:flex 左右對齊,左 logo + 校名(用 next/image),右上 4 個登入連結 + 3 顆字級鈕
6. `SiteNavbar.tsx`:ul 水平 9 個,hover 展開 ul.submenu(absolute,白底,陰影,深藍 hover)
7. RWD <768:用 `useState` 切漢堡,選單抽屜從右滑入

### C. 跑馬燈(1.5 hr)

8. `HeroBanner.tsx`:用 next/image 載大圖(可選 `embla-carousel-react` 套件做輪播,或純 CSS `@keyframes` 跑馬燈)
9. **本任務用靜態單圖就夠**(從截圖看目前是單圖+文字)

### D. 側邊 4 模組(2 hr)

10. `LeftSidebar.tsx` 組裝:常用連結(5 筆)→ 招生(3 筆)→ 技藝(1 筆 CTA)→ 行事曆(4 筆)
11. 每個模組用 `ModuleCard` + 自訂清單樣式(淺藍 icon + hover 反白)

### E. 公告 + 榮譽 + 影音(4 hr)

12. `TabFilter.tsx`:6 個 `<button>`,active 用 `bg-tyai-blue text-white`
13. `DataTable.tsx`:用 `<table>` 結構,thead `bg-tyai-blue text-white`、tbody 斑馬紋 `odd:bg-gray-50`
14. `Pagination.tsx`:1-9 + < >,active 同 tab 樣式
15. `YouTubeEmbed.tsx`:包 `aspect-video` + `<iframe loading="lazy">`
16. `VideoGallery.tsx`:grid-cols-2,4 張卡

### F. 影會列表(2-3 hr)

17. `MoreVideosList.tsx`:沿用 DataTable,但分頁資訊顯示「共 89 筆,目前 7-10,共 9 頁」
18. 範例資料從截圖手動 key 20 筆(其他用 lorem)

### G. RWD(2 hr)

19. 三斷點:
    - `lg:` ≥ 992px(預設桌面)
    - `md:` 768-991px(平板)
    - 預設 < 768px(手機)
20. 重點處理:navbar 漢堡、grid 變單欄、跑馬燈圖縮放、字級降一階

### H. 部署(1-2 hr)

21. `pnpm build` 確認 0 error
22. 部署到 Vercel:`vercel --prod`(或推到 GitHub 自動 deploy)
23. 對照截圖逐區塊驗收

---

## §6 驗收標準(DoD)

| 項目 | 標準 | 驗證方式 |
|------|------|---------|
| 5 欄布局 | 桌面 ≥992px 顯示 #left / #middle / #main_right 三欄,#main_top / #main_bottom 跨欄 | Chrome DevTools 截圖比對 |
| 9 模組都跑起來 | 常用連結/招生/技藝/行事曆/公告/榮譽/影音/影會(空)/影會列表 都有內容 | 手動捲動檢查 |
| 跑馬燈 | 圖+文字顯示正確 | 視覺對照截圖 |
| RWD 三斷點 | <768px 漢堡+單欄、768-991 中等、≥992 三欄 | DevTools 切斷點測 |
| 計數器 | 顯示「1129873 / 48」(或 mock 值) | footer 文字對照 |
| 公告分頁 | 至少能切換第 1 / 2 頁 | 手動點分頁 |
| 影音 embed | 至少 1 個 YouTube iframe 渲染成功 | 開發者工具看 network |

---

## §7 已知限制 / 風險

- [I] **原站計數器不還原** — 沒有 API,顯示靜態 mock 即可
- [I] **影音列表 89 筆** — 不必全部還原,手動 key 20 筆對照截圖視覺就夠驗收
- [I] **校別 6 tab 的真實資料** — 範例資料可能每個 tab 都有/某些空,首頁只看到「全部」tab 內容,其他 tab 不必硬填
- [O] **原始子頁面(9 個一級選單各自子頁)** — 不在本次還原範圍,只露出 navbar
- [?] **YouTube 頻道 ID** — 從現有 embed 推不到;若要還原真實影片,需手動從 YouTube 找
- [?] **跑馬燈是輪播還是靜態** — 從單張截圖無法判斷,實作先用靜態圖,未來要輪播再加 `embla-carousel-react`

---

## §8 完成 ticket 給專案經理(2 hr 內可獨立驗收的最小子集)

- [T1] 基礎 layout + 5 欄 + header/navbar/footer + 一個 ModuleCard
- [T2] 公告 + 榮譽 兩個列表模組(資料用 mock JSON)
- [T3] 影音 embed + 跑馬燈

完成 T1-T3 = MVP,視覺復刻 ≥ 70%;再做 T4-T6(全模組 + RWD + 部署)= 90%+
