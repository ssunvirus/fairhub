"use client";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { events } from "@/data/mock";
import { useStore } from "@/lib/store";
import { FairEvent } from "@/types";
import { PageHeading, EventList } from "./common";
import { EventDialog } from "./event-dialog";
export function CalendarPage() {
  const s = useStore();
  return s.ready ? (
    <CalendarContent key={String(s.preferences.demoMode)} />
  ) : (
    <p>일정을 불러오는 중입니다.</p>
  );
}
function CalendarContent() {
  const s = useStore();
  const query = useSearchParams().get("month");
  const initial =
    query && /^\d{4}-(0[1-9]|1[0-2])$/.test(query)
      ? `${query}-01`
      : s.today.slice(0, 7) + "-01";
  const [month, setMonth] = useState(new Date(initial + "T12:00:00"));
  const [selected, setSelected] = useState<FairEvent | null>(null);
  const year = month.getFullYear(),
    m = month.getMonth();
  const count = new Date(year, m + 1, 0).getDate();
  const offset = new Date(year, m, 1).getDay();
  const monthKey = `${year}-${String(m + 1).padStart(2, "0")}`;
  const monthEvents = events.filter(
    (e) =>
      e.date.startsWith(monthKey) ||
      (e.endDate && e.date < monthKey && e.endDate >= monthKey),
  );
  const cells = Array.from(
    { length: Math.ceil((count + offset) / 7) * 7 },
    (_, i) => i - offset + 1,
  );
  function move(n: number) {
    setMonth(new Date(year, m + n, 1));
  }
  return (
    <>
      <PageHeading
        eyebrow="PLAN YOUR FAIR"
        title="주요 일정"
        description="제출 마감일부터 행사 일정까지, 중요한 날짜를 확인하세요."
      />
      <section className="panel calendar-panel">
        <div className="calendar-toolbar">
          <div className="month-title">
            <h2>
              {year}년 {m + 1}월
            </h2>
            <span>{monthEvents.length}개의 일정</span>
          </div>
          <div className="calendar-controls">
            <button
              className="button small"
              onClick={() =>
                setMonth(new Date(s.today.slice(0, 7) + "-01T12:00:00"))
              }
            >
              {s.preferences.demoMode ? "시연 기준월" : "이번 달"}
            </button>
            <button
              className="icon-button"
              aria-label="이전 달"
              onClick={() => move(-1)}
            >
              <ChevronLeft />
            </button>
            <button
              className="icon-button"
              aria-label="다음 달"
              onClick={() => move(1)}
            >
              <ChevronRight />
            </button>
          </div>
        </div>
        <p className="scroll-hint">좌우로 밀어 한 주 전체 일정을 확인하세요.</p>
        <div className="calendar-scroll" tabIndex={0} role="region" aria-label="월별 일정 캘린더, 좌우 스크롤 가능">
          <div className="calendar-grid">
            {["일", "월", "화", "수", "목", "금", "토"].map((d, i) => (
              <div className={`weekday ${i === 0 ? "sunday" : ""}`} key={d}>
                {d}
              </div>
            ))}
            {cells.map((day, i) => {
              const valid = day > 0 && day <= count;
              const date = `${monthKey}-${String(day).padStart(2, "0")}`;
              const dayEvents = valid
                ? events.filter(
                    (e) => date >= e.date && date <= (e.endDate ?? e.date),
                  )
                : [];
              return (
                <div
                  className={`calendar-cell ${!valid ? "outside" : ""} ${date === s.today ? "today" : ""}`}
                  key={i}
                >
                  {valid && (
                    <>
                      <span
                        className={`day-number ${i % 7 === 0 ? "sunday" : ""}`}
                      >
                        {day}
                      </span>
                      {dayEvents.map((e) => (
                        <button
                          key={e.id}
                          className={`calendar-event category-${e.category.replaceAll(" ", "")}`}
                          onClick={() => setSelected(e)}
                        >
                          <span>{e.time}</span>
                          {e.title}
                        </button>
                      ))}
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>
        <div className="calendar-legend">
          <span>
            <i />
            제출 및 신청 마감 · 주요 행사
          </span>
          <span>일정을 선택하면 자세한 내용을 확인할 수 있습니다.</span>
        </div>
      </section>
      <section className="panel month-list">
        <div className="section-heading">
          <h2>{m + 1}월 일정 한눈에 보기</h2>
        </div>
        <EventList items={monthEvents} onSelect={setSelected} />
      </section>
      <EventDialog event={selected} onClose={() => setSelected(null)} />
    </>
  );
}
