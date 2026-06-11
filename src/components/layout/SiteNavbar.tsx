/**
 * SiteNavbar — 9 個一級選單的橫式 navbar
 *
 * 樣式來源:theme.css 的 .navbar 段
 *   - 深藍底 #13438D 對應 tyai-blue
 *   - 9 個一級選單水平排列(從 .navbar ul li)
 *   - hover 二層下拉:本票**不實作展開**(theme.css 用 display:none → :hover 切換,
 *     互動層放 T6 / 後續 RWD 完善票;T1 範圍只要 navbar 9 個按鈕就位)
 *
 * 9 個一級選單(從 02-page-structure.md 區塊 1 觀察):
 *   關於我們 / 行政 / 教務 / 學務 / 總務 / 實習 / 輔導 / 圖書館 / 學生家長
 *
 * T1 範圍:
 *   - 桌面 ≥992px:9 個一級選單水平顯示
 *   - <992px:仍水平顯示但允許橫向捲動(漢堡切換放 T6)
 *   - 不接 onClick / 不接 router(全部用 href="#" 佔位)
 */
const NAV_ITEMS = [
  "關於我們",
  "行政",
  "教務",
  "學務",
  "總務",
  "實習",
  "輔導",
  "圖書館",
  "學生家長",
] as const;

export default function SiteNavbar() {
  return (
    <nav className="w-full bg-tyai-blue text-white">
      <ul className="mx-auto flex max-w-[1560px] items-stretch overflow-x-auto px-2 lg:justify-center lg:overflow-visible">
        {NAV_ITEMS.map((label) => (
          <li
            key={label}
            className="flex shrink-0 items-center"
          >
            <a
              href="#"
              className="block px-3 py-3 text-sm font-medium transition-colors hover:bg-tyai-teal lg:px-5 lg:text-base"
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
