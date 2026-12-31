"use client";
import Link from "next/link";
import {
  ArrowUpRight,
  Bookmark,
  Download,
  Paperclip,
  Search,
  Inbox,
} from "lucide-react";
import { Attachment, FairEvent, Notice } from "@/types";
import { useStore } from "@/lib/store";
import { dday, daysUntil, formatDate } from "@/lib/date";
export function PageHeading({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="page-heading">
      <div>
        <div className="eyebrow">{eyebrow}</div>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      {children}
    </div>
  );
}
export function CategoryBadge({ category }: { category: string }) {
  return (
    <span className={`category category-${category.replaceAll(" ", "")}`}>
      {category}
    </span>
  );
}
export function BookmarkButton({ id }: { id: string }) {
  const s = useStore();
  const active = s.bookmarks.includes(id);
  return (
    <button
      className={`icon-button bookmark-button ${active ? "saved" : ""}`}
      aria-label={active ? "즐겨찾기 해제" : "즐겨찾기 추가"}
      aria-pressed={active}
      disabled={!s.ready}
      onClick={() => s.toggleBookmark(id)}
    >
      <Bookmark size={20} fill={active ? "currentColor" : "none"} />
    </button>
  );
}
export function NoticeTable({
  items,
  compact = false,
}: {
  items: Notice[];
  compact?: boolean;
}) {
  const s = useStore();
  if (!items.length)
    return (
      <Empty
        title="표시할 공지가 없습니다"
        text="검색어나 필터를 변경해 보세요."
      />
    );
  return (
    <div className="table-scroll">
      <table className={`notice-table ${compact ? "compact" : ""}`}>
        <thead>
          <tr>
            <th>공지 제목</th>
            <th>분류</th>
            <th>발송일</th>
            {!compact && <th>상태</th>}
            <th>
              <span className="sr-only">즐겨찾기</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {items.map((n) => {
            const unread = !s.read.includes(n.id);
            return (
              <tr key={n.id}>
                <td>
                  <Link
                    className={`notice-title ${unread ? "unread" : ""}`}
                    href={`/notices/${n.id}`}
                  >
                    {unread && <span className="unread-dot" />}
                    <span>{n.title}</span>
                    {n.attachments.length > 0 && (
                      <Paperclip
                        className="attachment-icon"
                        size={16}
                        aria-label="첨부파일 있음"
                      />
                    )}
                  </Link>
                </td>
                <td>
                  <CategoryBadge category={n.category} />
                </td>
                <td className="date-cell">{formatDate(n.sentAt)}</td>
                {!compact && (
                  <td>
                    <span className={unread ? "status-unread" : "muted"}>
                      {unread ? "미확인" : "읽음"}
                    </span>
                  </td>
                )}
                <td>
                  <BookmarkButton id={n.id} />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
export function Empty({ title, text }: { title: string; text: string }) {
  return (
    <div className="empty">
      <Inbox size={34} />
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  );
}
export function SearchInput({
  value,
  onChange,
  placeholder,
}: {
  value: string;
  onChange: (s: string) => void;
  placeholder: string;
}) {
  return (
    <label className="search-input">
      <Search size={20} />
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
      />
    </label>
  );
}
export function DownloadLink({ file }: { file: Attachment }) {
  return (
    <a
      className="download-button"
      href={file.url}
      download={file.name}
      aria-label={`${file.name} 다운로드`}
    >
      <Download size={18} />
      <span>다운로드</span>
    </a>
  );
}
export function EventList({
  items,
  onSelect,
}: {
  items: FairEvent[];
  onSelect?: (event: FairEvent) => void;
}) {
  const s = useStore();
  return (
    <div className="event-list">
      {items.length ? (
        items.map((e) => (
          <button
            className="event-row"
            key={e.id}
            onClick={() => onSelect?.(e)}
          >
            <div className="event-date">
              <span>{e.date.slice(5, 7)}월</span>
              <strong>{e.date.slice(8)}</strong>
            </div>
            <div className="event-info">
              <span className="event-kind">{e.category}</span>
              <strong>{e.title}</strong>
              <span>
                {e.time} · {e.location}
              </span>
            </div>
            <span
              className={`dday ${daysUntil(e.date, s.today) <= 3 ? "near" : ""}`}
            >
              {dday(daysUntil(e.date, s.today))}
            </span>
          </button>
        ))
      ) : (
        <Empty
          title="다가오는 일정이 없습니다"
          text="캘린더에서 전체 일정을 확인하세요."
        />
      )}
    </div>
  );
}
export function SectionLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link className="text-link" href={href}>
      {children}
      <ArrowUpRight size={16} />
    </Link>
  );
}
