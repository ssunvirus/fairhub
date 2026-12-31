"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  LayoutDashboard,
  Bell,
  CalendarDays,
  Files,
  Bookmark,
  Settings,
  ChevronDown,
  ArrowUpRight,
  Menu,
  X,
  GalleryVerticalEnd,
} from "lucide-react";
import { useStore } from "@/lib/store";
import { notices } from "@/data/mock";
const nav = [
  { href: "/", label: "대시보드", icon: LayoutDashboard },
  { href: "/notices", label: "공지사항", icon: Bell },
  { href: "/calendar", label: "주요 일정", icon: CalendarDays },
  { href: "/attachments", label: "첨부자료", icon: Files },
  { href: "/bookmarks", label: "즐겨찾기", icon: Bookmark },
  { href: "/settings", label: "설정", icon: Settings },
];
export function Shell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const store = useStore();
  const [menu, setMenu] = useState(false);
  const [alerts, setAlerts] = useState(false);
  const current = nav.find((n) =>
    n.href === "/" ? path === "/" : path.startsWith(n.href),
  );
  const unread = notices.filter((n) => !store.read.includes(n.id)).length;
  return (
    <div className="app-shell">
      <aside className={`sidebar ${menu ? "is-open" : ""}`}>
        <Link href="/" className="brand" onClick={() => setMenu(false)}>
          <span className="brand-mark">
            <GalleryVerticalEnd size={24} />
          </span>
          FairHub<span className="brand-dot">.</span>
        </Link>
        <button
          className="mobile-close icon-button"
          aria-label="메뉴 닫기"
          onClick={() => setMenu(false)}
        >
          <X />
        </button>
        <div className="workspace-label">GALLERY WORKSPACE</div>
        <div className="fair-select">
          <div className="fair-symbol">27</div>
          <div>
            <strong>2027 화랑미술제</strong>
            <span>참가 갤러리 워크스페이스</span>
          </div>
          <ChevronDown size={16} />
        </div>
        <nav aria-label="주 메뉴">
          {nav.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setMenu(false)}
              className={`nav-item ${current?.href === href ? "active" : ""}`}
              aria-current={current?.href === href ? "page" : undefined}
            >
              <Icon size={20} />
              <span>{label}</span>
              {href === "/notices" && store.ready && (
                <b className="nav-count">{unread}</b>
              )}
            </Link>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="demo-card">
            <span className="small-label">TEST WORKSPACE</span>
            <strong>함께 준비하는 미술제</strong>
            <p>
              필요한 소식을 한곳에서
              <br />
              차분하게 확인하세요.
            </p>
            <span className="demo-pill">테스트용 MVP</span>
          </div>
          <div className="association">
            한국화랑협회 <ArrowUpRight size={15} />
            <small>회원 갤러리를 위한 FairHub</small>
          </div>
        </div>
      </aside>
      {menu && (
        <button
          className="menu-scrim"
          aria-label="메뉴 닫기"
          onClick={() => setMenu(false)}
        />
      )}
      <div className="main-shell">
        <header className="topbar">
          <div className="header-location">
            <button
              className="mobile-menu icon-button"
              aria-label="메뉴 열기"
              onClick={() => setMenu(true)}
            >
              <Menu />
            </button>
            <span className="muted">워크스페이스</span>
            <span className="divider">/</span>
            <strong>{current?.label}</strong>
          </div>
          <div className="header-actions">
            <span className="test-badge">가상 데이터 · 시연용</span>
            <div className="notification-wrap">
              <button
                className="icon-button notification-button"
                aria-label="알림 확인"
                aria-expanded={alerts}
                onClick={() => setAlerts(!alerts)}
              >
                <Bell size={21} />
                <i />
              </button>
              {alerts && (
                <div className="notification-panel">
                  <strong>확인하지 않은 공지</strong>
                  <p>새로운 소식을 확인해 주세요.</p>
                  {notices
                    .filter((n) => !store.read.includes(n.id))
                    .slice(0, 3)
                    .map((n) => (
                      <Link
                        href={`/notices/${n.id}`}
                        onClick={() => setAlerts(false)}
                        key={n.id}
                      >
                        {n.title}
                        <ArrowUpRight size={16} />
                      </Link>
                    ))}
                  {unread === 0 && <p>모든 공지를 확인했습니다.</p>}
                  <Link href="/notices" onClick={() => setAlerts(false)}>
                    전체 공지 보기 →
                  </Link>
                </div>
              )}
            </div>
            <Link href="/settings" className="profile">
              <span className="avatar">서</span>
              <span>
                <strong>서연 갤러리</strong>
                <small>김서연 담당자</small>
              </span>
              <ChevronDown size={16} />
            </Link>
          </div>
        </header>
        <main id="main-content" className="main-content">
          {store.storageError && (
            <div role="alert" className="storage-alert">
              {store.storageError}
            </div>
          )}
          {children}
          <footer className="footer">
            <span>© 2027 FairHub. Gallery, connected.</span>
            <span>
              모든 공지 · 일정 · 사용자 정보는 테스트용 가상 데이터입니다.
            </span>
          </footer>
        </main>
      </div>
    </div>
  );
}
