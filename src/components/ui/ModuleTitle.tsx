/**
 * ModuleTitle — 模組卡片標題列
 *
 * 為什麼獨立拆元件:
 *   9 個模組(常用連結 / 招生 / 技藝 / 行事曆 / 公告 / 榮譽 / 影音 / 影會列表 等)都共用
 *   「深藍 #13438D + 底線 + 標題」這個視覺 pattern,集中改樣式不用逐一動 9 處。
 *
 * 樣式來源:theme.css (校園佈景主題的 .module title pattern)
 *   - text-tyai-blue: 顏色用色票 token
 *   - border-b-2 + border-tyai-blue: 底線 2px 跟字同色
 *   - pl-3: 留左 padding 跟 ModuleCard 內容對齊
 *
 * T1 範圍:只實作外觀,不放 icon / 副標題 / 折疊按鈕(留給 T2 模組個別加)。
 */
type ModuleTitleProps = {
  children: React.ReactNode;
};

export default function ModuleTitle({ children }: ModuleTitleProps) {
  return (
    <h2 className="border-b-2 border-tyai-blue pb-2 pl-3 text-lg font-semibold text-tyai-blue">
      {children}
    </h2>
  );
}
