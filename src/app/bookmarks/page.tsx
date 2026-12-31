import { Suspense } from "react";
import { NoticesPage } from "@/components/notices";
export const metadata = { title: "즐겨찾기" };
export default function Page() {
  return (
    <Suspense fallback={<p>즐겨찾기를 불러오는 중입니다.</p>}>
      <NoticesPage bookmarksOnly />
    </Suspense>
  );
}
