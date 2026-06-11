/**
 * SiteFooter — 頁尾(校名地址電話 + 計數器 + 著作權)
 *
 * 樣式來源:theme.css 的 footer 段 + 02-page-structure.md §Footer
 *   - 深藍底 #10335B 對應 tyai-footer
 *   - 白字 text-white
 *   - 計數器:瀏覽人次 1129873 / 今日 48(純靜態 mock,原站有 API 我們不接)
 *
 * T1 範圍:
 *   - 桌面 ≥992px:三欄(校名地址電話 / 計數器 / 著作權)
 *   - <992px:單欄堆疊
 *   - 不放社群 icon(放 T2 模組或後續)
 */
export default function SiteFooter() {
  return (
    <footer className="w-full bg-tyai-footer text-white">
      <div className="mx-auto grid max-w-[1560px] grid-cols-1 gap-6 px-4 py-6 text-sm md:grid-cols-3 lg:px-8">
        {/* 校名地址電話 */}
        <div>
          <p className="font-semibold">
            國立臺北科技大學附屬桃園農工高級中等學校
          </p>
          <p className="mt-1 text-white/80">
            地址:(32091)桃園市中壢區德育路二段 149 號
          </p>
          <p className="text-white/80">電話:(03)333-3921</p>
          <p className="text-white/80">傳真:(03)333-3925</p>
        </div>

        {/* 計數器(mock) */}
        <div>
          <p className="font-semibold">瀏覽統計</p>
          <p className="mt-1 text-white/80">瀏覽人次:1,129,873</p>
          <p className="text-white/80">今日瀏覽:48</p>
        </div>

        {/* 著作權 */}
        <div className="md:text-right">
          <p className="text-white/80">
            Copyright ©{" "}
            {new Date().getFullYear()} TYAI. All rights reserved.
          </p>
          <p className="mt-1 text-white/60">復刻練習用,非官方站台</p>
        </div>
      </div>
    </footer>
  );
}
