"use client";
import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Bell,
  CalendarDays,
  Clock3,
  FileText,
  ArrowRight,
} from "lucide-react";
import { notices, events } from "@/data/mock";
import { useStore } from "@/lib/store";
import { dday, daysUntil, formatDate } from "@/lib/date";
import { FairEvent } from "@/types";
import { PageHeading, NoticeTable, EventList, SectionLink } from "./common";
import { EventDialog } from "./event-dialog";
export function Dashboard() {
  const s = useStore();
  const [selected, setSelected] = useState<FairEvent | null>(null);
  const upcoming = events.filter(
    (e) => daysUntil(e.endDate ?? e.date, s.today) >= 0,
  );
  const next = upcoming.find((e) => e.title.includes("마감"));
  const unread = notices.filter((n) => !s.read.includes(n.id)).length;
  return (
    <>
      <PageHeading
        eyebrow="YOUR GALLERY, CONNECTED"
        title="대시보드"
        description="반갑습니다, 서연 갤러리님. 미술제 준비에 필요한 소식을 확인하세요."
      >
        <div className="today-label">
          <CalendarDays size={18} />
          {formatDate(s.today)}
          <span>{s.preferences.demoMode ? "시연 기준일" : "오늘"}</span>
        </div>
      </PageHeading>
      <section className="fair-banner">
        <div>
          <span className="banner-tag">
            <i />
            참가 준비 중
          </span>
          <h2>2027 화랑미술제</h2>
          <p>미술로 연결되는 봄, 함께 준비하는 새로운 만남</p>
          <div className="banner-meta">
            <span>2027.04.08 — 04.11</span>
            <span className="banner-separator" />
            <span>가상 전시장 · 시연 일정</span>
          </div>
        </div>
        <div className="banner-art" aria-hidden="true">
          <span>
            GALLERIES
            <br />
            ART FAIR
          </span>
          <strong>2027</strong>
          <div className="art-lines" />
        </div>
      </section>
      <div className="stats-grid">
        <Link href="/notices" className="stat-card">
          <div>
            <span>전체 공지사항</span>
            <FileText size={20} />
          </div>
          <strong>
            {notices.length}
            <small>건</small>
          </strong>
          <p>
            미술제의 모든 소식
            <ArrowUpRight size={16} />
          </p>
        </Link>
        <Link href="/notices?filter=unread" className="stat-card">
          <div>
            <span>미확인 공지사항</span>
            <Bell size={20} />
          </div>
          <strong>
            {s.ready ? unread : "—"}
            <small>건</small>
            <i className="stat-dot" />
          </strong>
          <p>
            놓치지 말고 확인해 주세요
            <ArrowUpRight size={16} />
          </p>
        </Link>
        <Link href="/calendar" className="stat-card">
          <div>
            <span>다가오는 주요 일정</span>
            <CalendarDays size={20} />
          </div>
          <strong>
            {upcoming.length}
            <small>개</small>
          </strong>
          <p>
            오늘 이후 예정된 일정
            <ArrowUpRight size={16} />
          </p>
        </Link>
        <div className="stat-card deadline-stat">
          <div>
            <span>가장 가까운 마감</span>
            <Clock3 size={20} />
          </div>
          <strong>{next ? dday(daysUntil(next.date, s.today)) : "—"}</strong>
          <p>{next ? formatDate(next.date) : "예정된 마감이 없습니다"}</p>
        </div>
      </div>
      {next && (
        <Link href={`/notices/${next.noticeId}`} className="deadline-banner">
          <div className="deadline-icon">
            <Clock3 size={21} />
          </div>
          <div>
            <span>꼭 확인해 주세요</span>
            <strong>{next.title}</strong>
          </div>
          <span className="deadline-date">
            {formatDate(next.date)} {next.time}까지
          </span>
          <span className="dday near">
            {dday(daysUntil(next.date, s.today))}
          </span>
          <ArrowRight size={20} />
        </Link>
      )}
      <section className="panel latest-panel">
        <div className="section-heading">
          <div>
            <h2>
              최신 공지사항 <span>{notices.length}</span>
            </h2>
            <p>미술제 준비를 위한 새로운 안내입니다.</p>
          </div>
          <SectionLink href="/notices">전체 보기</SectionLink>
        </div>
        <NoticeTable items={notices.slice(0, 5)} compact />
      </section>
      <div className="dashboard-bottom">
        <section className="panel">
          <div className="section-heading">
            <div>
              <h2>다가오는 주요 일정</h2>
              <p>중요한 일정을 미리 준비하세요.</p>
            </div>
            <SectionLink href="/calendar">캘린더 보기</SectionLink>
          </div>
          <EventList items={upcoming.slice(0, 3)} onSelect={setSelected} />
        </section>
        <aside className="preparation-card">
          <span className="eyebrow">READY FOR THE FAIR</span>
          <div className="preparation-number">01—04</div>
          <h2>
            차근차근,
            <br />
            미술제를 준비하세요.
          </h2>
          <p>
            공지 확인부터 자료 제출까지.
            <br />
            필요한 안내를 한곳에 모았습니다.
          </p>
          <Link href="/attachments" className="button">
            첨부자료 살펴보기
            <ArrowUpRight size={18} />
          </Link>
          <span className="preparation-caption">
            A little preparation, a better fair.
          </span>
        </aside>
      </div>
      <EventDialog event={selected} onClose={() => setSelected(null)} />
    </>
  );
}
