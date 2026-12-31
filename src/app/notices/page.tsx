import { Suspense } from "react";
import { NoticesPage } from "@/components/notices";
export const metadata = { title: "공지사항" };
export default function Page() {
  return (
    <Suspense fallback={<p>공지를 불러오는 중입니다.</p>}>
      <NoticesPage />
    </Suspense>
  );
}
