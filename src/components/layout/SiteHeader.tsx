/**
 * SiteHeader — 上方 header 區(校徽 + 校名 + 4 個登入連結)
 *
 * 樣式來源:theme.css 的 header 段
 *   - 白底 .theme { background: #ffffff; }
 *   - 校徽 + 校名 logo 區(本票放純文字「校徽」佔位,T3 才換真實校徽 SVG)
 *   - 右側 4 個登入連結(網站導覽 / 友善 / English / 影音)
 *
 * T1 範圍:
 *   - 桌面 ≥992px:左右 flex 對齊(校徽校名在左、4 個連結在右)
 *   - <992px:同一行堆疊(漢堡抽屜、字級按鈕放 T6,本票不實作)
 *   - 不接 onClick / 不接 router(T1 純靜態呈現)
 */
export default function SiteHeader() {
  return (
    <header className="flex w-full flex-col items-center justify-between gap-2 border-b border-gray-200 bg-white px-4 py-3 lg:flex-row lg:px-8">
      {/* 左側:校徽 + 校名 */}
      <div className="flex items-center gap-3">
        <div
          aria-label="校徽"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-tyai-blue text-xs font-semibold text-white"
        >
          校徽
        </div>
        <div className="flex flex-col leading-tight">
          <span className="text-base font-semibold text-tyai-blue sm:text-lg">
            國立臺北科技大學附屬桃園農工高級中等學校
          </span>
          <span className="text-xs text-gray-500 sm:text-sm">
            The Affiliated Taoyuan Agricultural &amp; Industrial Senior High
            School of NTUT
          </span>
        </div>
      </div>

      {/* 右側:4 個登入連結 */}
      <nav className="flex flex-wrap items-center gap-2 text-sm text-tyai-blue">
        <a className="rounded px-2 py-1 hover:bg-tyai-bg" href="#">
          網站導覽
        </a>
        <a className="rounded px-2 py-1 hover:bg-tyai-bg" href="#">
          友善列印
        </a>
        <a className="rounded px-2 py-1 hover:bg-tyai-bg" href="#">
          English
        </a>
        <a className="rounded px-2 py-1 hover:bg-tyai-bg" href="#">
          影音
        </a>
      </nav>
    </header>
  );
}
