# Sprint Tickets — tyai-clone T1 復刻

> 對象:工程師 / 測試代理 / 程式碼 reviewer
> 範圍:僅 T1 票(本次 sprint 最小子集)
> 工時:≤ 1 hr

---

## Ticket T1: 基礎 layout + 5 欄 + header/navbar/footer + 一個 ModuleCard

**類型**: feature
**複雜度**: S (≤1 hr)
**依賴**: 無
**Parallelizable**: 否(下一棒 T2-T6 才有平行性)
**上線驗收者**: 使用者本人 curl `http://localhost:3000` 確認 200 + 視覺對照截圖

### Given / When / Then

**Given** 我們在 `/home/hoonsoropenclaw/permanent-projects/tyai-clone/`(本機 git repo, branch: `main`, 1 個 init commit),且
- Node.js v22.22.3 / npm 10.9.8 已安裝
- 反向工程規格在 `analysis/04-rebuild-checklist.md` 跟 `analysis/05-screenshots/theme.css` 都有
- 目標視覺截圖: `analysis/05-screenshots/01-homepage-full.png`
- 真實色票: `tyai-blue #13438D / tyai-teal #00ad8f / tyai-cyan #05BCE9 / tyai-footer #10335B / tyai-bg #f2f7f9`

**When** 跑完整 T1 實作流程(下述 7 步)

**Then** 拿到以下 4 個 deliverable:

| # | 產出 | 驗證方式 |
|---|------|---------|
| 1 | Next.js 14 App Router + TypeScript + Tailwind 專案骨架建立完成 | `npx create-next-app` 跑完無錯誤 |
| 2 | 5 個色票 token 在 `src/app/globals.css` 註冊(Tailwind 4 `@theme` 路線) | `grep -E "tyai-(blue\|teal\|cyan\|footer\|bg)" src/app/globals.css` 5 行全到 |
| 3 | 5 欄布局跑起來,5 個區塊都有對應 HTML 元素 | `curl http://localhost:3000` 回 200,且 HTML 含 `id="main_top" / #left / #middle / #main_right / #main_bottom` 5 個 ID |
| 4 | TypeScript / Next build / curl 三重驗證全綠 | `npx tsc --noEmit` 0 error / `npm run build` 0 error / `curl -I http://localhost:3000` HTTP 200 |

### 必含元件清單(從 `04-rebuild-checklist.md` §3 Component Tree 縮到 T1 範圍)

| 元件 | 路徑 | T1 範圍細節 |
|------|------|-----------|
| `SiteHeader` | `src/components/layout/SiteHeader.tsx` | 白底 + 校徽 + 校名 + 4 個登入連結(網站導覽/友善/English/影音)。RWD 漢堡 **不實作**(放 T6) |
| `SiteNavbar` | `src/components/layout/SiteNavbar.tsx` | 深藍底 `#13438D` + 9 個一級選單(關於我們/行政/教務/學務/總務/實習/輔導/圖書館/學生家長)。hover 二層下拉 **靜態不展開** |
| `SiteFooter` | `src/components/layout/SiteFooter.tsx` | 深藍底 `#10335B` 白字 + 校名地址電話傳真 + 計數器(mock 1129873/48)+ 著作權 |
| `MainLayout` | `src/components/layout/MainLayout.tsx` | 5 欄 CSS grid:`#main_top / #left / #middle / #main_right / #main_bottom`,桌面 ≥992px 三欄(3+6+3)、手機單欄 |
| `ModuleCard` | `src/components/ui/ModuleCard.tsx` | 白底 + 圓角 + 陰影 + padding,統一外殼;`title` prop 顯示模組標題(用 `ModuleTitle`) |
| `ModuleTitle` | `src/components/ui/ModuleTitle.tsx` | 深藍 `#13438D` + 底線 + 標題文字(在 ModuleCard 內使用) |
| `app/layout.tsx` | `src/app/layout.tsx` | RootLayout:`<html lang="zh-Hant">` + `SiteHeader` + `{children}` + `SiteFooter` |
| `app/page.tsx` | `src/app/page.tsx` | `<MainLayout>`,5 個區塊中 4 個空(只 #middle 顯示「中段內容待補」) |

### 5 欄 Grid 實作錨點

```tsx
// MainLayout.tsx 草稿
<div className="mx-auto max-w-[1560px] grid grid-cols-12 gap-3 px-3">
  <section id="main_top"    className="col-span-12">{/* 全寬 */}</section>
  <aside   id="left"        className="col-span-12 lg:col-span-3">{/* 左側 */}</aside>
  <main    id="middle"      className="col-span-12 lg:col-span-6">{/* 主 */}</main>
  <aside   id="main_right"  className="col-span-12 lg:col-span-3">{/* 右側 */}</aside>
  <section id="main_bottom" className="col-span-12">{/* 全寬 */}</section>
</div>
```

### Tailwind 4 色票(`src/app/globals.css` 用 `@theme inline` 註冊,Tailwind 4 zero-config 路線)

> **為什麼寫 globals.css 不是 tailwind.config.ts**:create-next-app 16.x 用 Tailwind 4 + `@tailwindcss/postcss` 預設沒有產生 `tailwind.config.ts`,色票 token 改用 CSS variables + `@theme` directive。`bg-tyai-blue` / `text-tyai-cyan` 等 utility class 從 `--color-tyai-blue` 自動生成。

```css
@theme inline {
  --color-tyai-blue:   #13438D;
  --color-tyai-teal:   #00ad8f;
  --color-tyai-cyan:   #05BCE9;
  --color-tyai-footer: #10335B;
  --color-tyai-bg:     #f2f7f9;
}
```

### RWD

- **桌面 ≥992px**:`#left` `lg:col-span-3` + `#middle` `lg:col-span-6` + `#main_right` `lg:col-span-3`(三欄)
- **<992px**:5 個區塊都 `col-span-12`(單欄堆疊)
- **漢堡選單、字級降階、navbar 抽屜**:放 T6,**不實作**

### Out of Scope(T1 不做,T2-T6 才做)

- ❌ 跑馬燈輪播(`MainTop.tsx` / `HeroBanner.tsx` → T3)
- ❌ 9 個內容模組的實際資料(常用連結/招生/技藝/行事曆/公告/榮譽/影音/影會列表 → T2)
- ❌ RWD < 768px 的漢堡 + 字級按鈕(→ T6)
- ❌ YouTube embed / 計數器 API / 後端 / DB(整個專案不接)
- ❌ 9 個一級選單各自子頁(整個專案不做子頁)
- ❌ 部署到 Vercel(→ T6 / 後續棒 2)

### 風險 / 已知限制

- **T1 視覺完成度預估 30-40%** — 只跑骨架,沒模組內容
- **Navbar hover 下拉不展開** — 視覺可接受、互動放 T6
- **圖片** — 不引入校徽 SVG(避免資產授權問題),用文字「校徽」佔位
- **計數器** — 純靜態文字「瀏覽人次 1129873 / 今日 48」

### 完成後 commit 格式

```
feat(T1): scaffold tyai-clone homepage with 5-column layout

- npx create-next-app@latest 初始化(Next 14 App Router + TypeScript + Tailwind)
- tailwind.config.ts 加 5 個 tyai-* 色票(blue/teal/cyan/footer/bg)
- 建立 SiteHeader / SiteNavbar / SiteFooter / MainLayout / ModuleCard / ModuleTitle 6 個元件
- 5 欄 grid 對應 #main_top / #left / #middle / #main_right / #main_bottom ID
- 桌面 ≥992px 三欄(<992 單欄堆疊)
- 4 個區塊空(只 #middle 顯示「中段內容待補」)

驗收:
- tsc 0 error
- npm run build 0 error
- curl http://localhost:3000 → HTTP 200
- 5 個 ID 都在 HTML 內
```

---

_L3 教訓(本次 sprint 適用,不入 MEMORY):_
- _「tsc/build/curl 三重驗證」是 Next.js T1 票最務實的 DoD,不要硬要 vitest 寫 unit test 為了 TDD 而 TDD_
- _「create-next-app 對既有 git repo 加 .gitignore」會直接覆蓋根目錄的 .gitignore 嗎?要驗證一次(下面會跑 `cat .gitignore` 確認 `._plan.md` 跟 `analysis/` 沒被覆蓋)_
