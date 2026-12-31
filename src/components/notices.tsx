"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, CheckCheck, Mail, Paperclip } from "lucide-react";
import { notices, events } from "@/data/mock";
import { categories, Notice } from "@/types";
import { useStore } from "@/lib/store";
import { formatDate } from "@/lib/date";
import {
  BookmarkButton,
  CategoryBadge,
  DownloadLink,
  NoticeTable,
  PageHeading,
  SearchInput,
} from "./common";
export function NoticesPage({
  bookmarksOnly = false,
}: {
  bookmarksOnly?: boolean;
}) {
  const s = useStore();
  const params = useSearchParams();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("전체");
  const [filter, setFilter] = useState(
    params.get("filter") === "unread" ? "unread" : "all",
  );
  const items = notices.filter(
    (n) =>
      (!bookmarksOnly || s.bookmarks.includes(n.id)) &&
      (category === "전체" || category === n.category) &&
      (filter !== "unread" || !s.read.includes(n.id)) &&
      `${n.title} ${n.body}`.toLowerCase().includes(query.toLowerCase()),
  );
  return (
    <>
      <PageHeading
        eyebrow={bookmarksOnly ? "SAVED FOR LATER" : "NOTICES & UPDATES"}
        title={bookmarksOnly ? "즐겨찾기" : "공지사항"}
        description={
          bookmarksOnly
            ? "다시 확인하고 싶은 공지를 한곳에 모았습니다."
            : "미술제의 주요 안내와 새로운 소식을 확인하세요."
        }
      />
      <section className="panel">
        <div className="notice-toolbar">
          <div className="tabs" aria-label="읽음 필터">
            <button
              className={filter === "all" ? "selected" : ""}
              onClick={() => setFilter("all")}
            >
              전체{" "}
              <span>
                {
                  notices.filter(
                    (n) => !bookmarksOnly || s.bookmarks.includes(n.id),
                  ).length
                }
              </span>
            </button>
            <button
              className={filter === "unread" ? "selected" : ""}
              onClick={() => setFilter("unread")}
            >
              미확인
            </button>
          </div>
          <button
            className="button small"
            disabled={!s.ready || !items.length}
            onClick={() => s.markAllRead(items.map((n) => n.id))}
          >
            <CheckCheck size={18} />
            현재 목록 모두 읽음
          </button>
        </div>
        <div className="filter-bar">
          <SearchInput
            value={query}
            onChange={setQuery}
            placeholder="공지 제목 또는 내용 검색"
          />
          <label className="select-label">
            <span className="sr-only">카테고리</span>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="전체">전체 카테고리</option>
              {categories.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>
        </div>
        <div className="result-count" aria-live="polite">
          총 <strong>{items.length}</strong>개의 공지사항
          {(query || category !== "전체" || filter !== "all") && (
            <button
              className="text-link"
              onClick={() => {
                setQuery("");
                setCategory("전체");
                setFilter("all");
              }}
            >
              필터 초기화
            </button>
          )}
        </div>
        <NoticeTable items={s.ready ? items : []} />
      </section>
      <div className="sample-note">
        공지사항과 첨부자료는 모두 테스트를 위해 작성한 가상 데이터입니다.
      </div>
    </>
  );
}
export function NoticeDetail({ notice }: { notice: Notice }) {
  const s = useStore();
  const opened = useRef(false);
  const { ready, setRead } = s;
  useEffect(() => {
    if (ready && !opened.current) {
      opened.current = true;
      setRead(notice.id, true);
    }
  }, [ready, setRead, notice.id]);
  const related = events.filter((e) => e.noticeId === notice.id);
  return (
    <>
      <Link className="back-link" href="/notices">
        <ArrowLeft size={18} />
        공지사항 목록
      </Link>
      <article className="panel notice-detail">
        <div className="detail-heading">
          <div>
            <CategoryBadge category={notice.category} />
            {notice.important && (
              <span className="important-label">주요 안내</span>
            )}
            <h1>{notice.title}</h1>
            <div className="mail-meta">
              <span>
                <Mail size={17} />
                {notice.sender}
              </span>
              <span>{formatDate(notice.sentAt)} 10:00</span>
            </div>
          </div>
          <BookmarkButton id={notice.id} />
        </div>
        <div className="detail-actions">
          <span
            className={s.read.includes(notice.id) ? "muted" : "status-unread"}
          >
            {s.read.includes(notice.id)
              ? "읽은 공지입니다"
              : "미확인 공지입니다"}
          </span>
          <button
            className="button small"
            disabled={!s.ready}
            onClick={() => s.setRead(notice.id, !s.read.includes(notice.id))}
          >
            {s.read.includes(notice.id) ? "안 읽음으로 표시" : "읽음으로 표시"}
          </button>
        </div>
        <section className="summary-box">
          <h2>주요 내용 요약</h2>
          <ul>
            {notice.summary.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </section>
        <section className="email-body">
          <h2 className="eyebrow">EMAIL CONTENT</h2>
          <div>{notice.body}</div>
        </section>
        {related.length > 0 && (
          <section className="related-events">
            <h2>관련 일정</h2>
            {related.map((e) => (
              <Link key={e.id} href={`/calendar?month=${e.date.slice(0, 7)}`}>
                <span>{e.title}</span>
                <strong>
                  {formatDate(e.date)} {e.time} →
                </strong>
              </Link>
            ))}
          </section>
        )}
        <section className="detail-files">
          <h2>
            <Paperclip size={20} />
            첨부파일 <span>{notice.attachments.length}</span>
          </h2>
          {notice.attachments.length ? (
            notice.attachments.map((f) => (
              <div className="file-row" key={f.id}>
                <div className="file-icon">{f.format}</div>
                <div className="file-info">
                  <strong>{f.name}</strong>
                  <span>{f.size} · 테스트용 샘플</span>
                </div>
                <DownloadLink file={f} />
              </div>
            ))
          ) : (
            <p className="muted">첨부파일이 없는 공지입니다.</p>
          )}
        </section>
      </article>
      <div className="detail-bottom">
        <Link className="button" href="/notices">
          <ArrowLeft size={18} />
          목록으로 돌아가기
        </Link>
      </div>
    </>
  );
}
