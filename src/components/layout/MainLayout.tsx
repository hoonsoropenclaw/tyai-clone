/**
 * MainLayout — 5 欄 grid 布局
 *
 * 樣式來源:01-tech-stack.md + 02-page-structure.md
 *   - 5 個 ID 是校園佈景主題(iead/nss 系列)的固定 layout signature:
 *     #main_top / #left / #middle / #main_right / #main_bottom
 *   - 桌面 ≥992px:#left 3 / #middle 6 / #main_right 3(三欄)
 *   - <992px:5 個區塊都全寬(單欄堆疊)
 *
 * T1 範圍:
 *   - 5 個區塊都用 ModuleCard 風格外殼(空殼)
 *   - 只 #middle 顯示「中段內容待補」文字(讓使用者 curl 200 能驗到 5 個 ID + 看到中段文字)
 *   - 其餘 4 個區塊空殼佔位(等 T2-T6 模組實作再填)
 *
 * 為什麼不用 <div role="...">:用 HTML5 semantic <section>/<aside>/<main> 標籤就夠,
 * 既符合 SEO/a11y、又省一條 utility class。
 */
export default function MainLayout() {
  return (
    <div className="mx-auto grid max-w-[1560px] grid-cols-12 gap-3 px-3 py-4">
      {/* 區塊 1:跑馬燈 + 主視覺(T3 才填,目前空殼) */}
      <section
        id="main_top"
        className="col-span-12 rounded-lg bg-white p-4 shadow-md"
      >
        <p className="text-center text-sm text-gray-500">
          跑馬燈 + 主視覺待補(T3)
        </p>
      </section>

      {/* 區塊 2-5:左側 4 個模組(T2 才填,目前空殼) */}
      <aside
        id="left"
        className="col-span-12 lg:col-span-3"
        aria-label="左側欄"
      >
        <div className="rounded-lg bg-white p-4 shadow-md">
          <p className="text-center text-sm text-gray-500">
            左側模組待補(T2)
          </p>
        </div>
      </aside>

      {/* 區塊 6-8:主內容(本票 #middle 顯示佔位文字) */}
      <main id="middle" className="col-span-12 lg:col-span-6">
        <div className="rounded-lg bg-white p-4 shadow-md">
          <p className="text-center text-sm text-gray-500">中段內容待補</p>
        </div>
      </main>

      {/* 右側欄(原站也幾乎是空殼,保留 ID 對齊) */}
      <aside
        id="main_right"
        className="col-span-12 lg:col-span-3"
        aria-label="右側欄"
      >
        <div className="rounded-lg bg-white p-4 shadow-md">
          <p className="text-center text-sm text-gray-500">
            右側欄待補(T2 之後視需要)
          </p>
        </div>
      </aside>

      {/* 區塊 9:更多影會(底部全寬) */}
      <section
        id="main_bottom"
        className="col-span-12 rounded-lg bg-white p-4 shadow-md"
      >
        <p className="text-center text-sm text-gray-500">
          底部全寬模組待補(T2-T3)
        </p>
      </section>
    </div>
  );
}
