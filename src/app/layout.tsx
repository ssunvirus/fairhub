import type { Metadata } from "next";
import "@fontsource/pretendard/400.css";
import "@fontsource/pretendard/500.css";
import "@fontsource/pretendard/600.css";
import "@fontsource/pretendard/700.css";
import "./globals.css";
import { StoreProvider } from "@/lib/store";
import { Shell } from "@/components/shell";
export const metadata: Metadata = {
  title: {
    default: "FairHub — 갤러리를 잇는 미술제 워크스페이스",
    template: "%s | FairHub",
  },
  description:
    "한국화랑협회 회원 갤러리를 위한 미술제 공지 및 일정 관리 플랫폼. 테스트용 가상 데이터로 구성된 MVP입니다.",
  robots: { index: false, follow: false },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body>
        <a className="skip-link" href="#main-content">
          본문으로 바로가기
        </a>
        <StoreProvider>
          <Shell>{children}</Shell>
        </StoreProvider>
      </body>
    </html>
  );
}
