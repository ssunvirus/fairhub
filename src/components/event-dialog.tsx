"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import { X, Clock, MapPin, CalendarDays, ArrowUpRight } from "lucide-react";
import { FairEvent } from "@/types";
import { CategoryBadge } from "./common";
import { formatDate } from "@/lib/date";
export function EventDialog({
  event,
  onClose,
}: {
  event: FairEvent | null;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (event) ref.current?.showModal();
    else ref.current?.close();
  }, [event]);
  return (
    <dialog
      ref={ref}
      className="event-dialog"
      onCancel={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {event && (
        <>
          <div className="dialog-top">
            <span className="eyebrow">SCHEDULE DETAIL</span>
            <button
              className="icon-button"
              onClick={onClose}
              aria-label="일정 상세 닫기"
            >
              <X />
            </button>
          </div>
          <CategoryBadge category={event.category} />
          <h2>{event.title}</h2>
          <div className="dialog-detail">
            <p>
              <CalendarDays size={19} />
              {formatDate(event.date)}
              {event.endDate && ` ~ ${formatDate(event.endDate)}`}
            </p>
            <p>
              <Clock size={19} />
              {event.time}
            </p>
            <p>
              <MapPin size={19} />
              {event.location}
            </p>
          </div>
          <p>{event.description}</p>
          <div className="sample-note">
            테스트용 가상 일정입니다. 실제 행사 일정과 관계없습니다.
          </div>
          <Link
            className="button primary"
            href={`/notices/${event.noticeId}`}
            onClick={onClose}
          >
            관련 공지 확인
            <ArrowUpRight size={18} />
          </Link>
        </>
      )}
    </dialog>
  );
}
