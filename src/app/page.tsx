import MainLayout from "@/components/layout/MainLayout";

/**
 * Home — 首頁組裝入口
 *
 * T1 範圍:只渲染 MainLayout(5 欄骨架)。
 * T2 之後:在 MainLayout 內各 ID 對應的區塊填入實際模組元件
 * (AnnouncementList / HonorList / VideoGallery 等)。
 */
export default function Home() {
  return <MainLayout />;
}
