import type { Metadata } from "next";
import "./globals.css";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteNavbar from "@/components/layout/SiteNavbar";
import SiteFooter from "@/components/layout/SiteFooter";

/**
 * RootLayout — 全站根 layout
 *
 * T1 範圍:
 *   - <html lang="zh-Hant">:原站是繁中,跟 globals.css 字型 fallback chain 一致
 *   - 把 SiteHeader + SiteNavbar + main({children}) + SiteFooter 串起來
 *   - 不接 ThemeProvider / 不接字級按鈕 store(放 T6 RWD 完善票)
 */
export const metadata: Metadata = {
  title: "國立臺北科技大學附屬桃園農工高級中等學校",
  description:
    "復刻自 tyai.tyc.edu.tw 首頁的視覺外觀(T1 ticket 範圍,僅骨架 + 5 欄布局)。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-Hant" className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-tyai-bg text-foreground">
        <SiteHeader />
        <SiteNavbar />
        <div className="flex-1">{children}</div>
        <SiteFooter />
      </body>
    </html>
  );
}
