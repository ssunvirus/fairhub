import { Suspense } from "react";
import { CalendarPage } from "@/components/calendar";
export const metadata = { title: "주요 일정" };
export default function Page() {
  return (
    <Suspense fallback={<p>일정을 불러오는 중입니다.</p>}>
      <CalendarPage />
    </Suspense>
  );
}
