import ModuleTitle from "./ModuleTitle";

/**
 * ModuleCard — 所有模組卡片的統一外殼
 *
 * 為什麼獨立拆:
 *   9 個內容模組(常用連結 / 招生 / 技藝 / 行事曆 / 公告 / 榮譽 / 影音 / 影會 / 影會列表)
 *   都有相同的「白底圓角陰影」外殼,集中改一次外觀不用動 9 處。
 *
 * 樣式來源:theme-cmgshtp.css 的 .module 樣式
 *   - bg-white rounded-lg shadow-md
 *   - box-shadow: 0 0 15px rgba(0,0,0,0.1)(Tailwind shadow-md 接近此視覺)
 *   - border-radius: 8px(Tailwind rounded-lg = 0.5rem = 8px)
 *
 * 結構:
 *   <ModuleCard title="...">  → 標題 + children 內容
 *   沒傳 title 就只渲染外殼(給 #main_top / #main_right / #main_bottom 等佔位用)。
 */
type ModuleCardProps = {
  title?: string;
  children?: React.ReactNode;
  className?: string;
};

export default function ModuleCard({
  title,
  children,
  className = "",
}: ModuleCardProps) {
  return (
    <section
      className={`m-1 rounded-lg bg-white p-5 shadow-md ${className}`}
    >
      {title ? <ModuleTitle>{title}</ModuleTitle> : null}
      {children ? <div className="mt-3">{children}</div> : null}
    </section>
  );
}
