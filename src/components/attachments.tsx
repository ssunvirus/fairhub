"use client";
import { useState } from "react";
import Link from "next/link";
import { notices } from "@/data/mock";
import { DownloadLink, Empty, PageHeading, SearchInput } from "./common";
export function AttachmentsPage() {
  const [query, setQuery] = useState("");
  const [format, setFormat] = useState("전체");
  const files = notices
    .flatMap((n) => n.attachments.map((f) => ({ ...f, notice: n })))
    .filter(
      (f) =>
        (format === "전체" || f.format === format) &&
        `${f.name} ${f.notice.title}`
          .toLowerCase()
          .includes(query.toLowerCase()),
    );
  return (
    <>
      <PageHeading
        eyebrow="YOUR RESOURCE LIBRARY"
        title="첨부자료"
        description="공지에 포함된 양식과 안내 자료를 빠르게 찾아보세요."
      />
      <section className="panel">
        <div className="filter-bar">
          <SearchInput
            value={query}
            onChange={setQuery}
            placeholder="파일명 또는 관련 공지 검색"
          />
          <select
            aria-label="파일 형식"
            value={format}
            onChange={(e) => setFormat(e.target.value)}
          >
            {["전체", "TXT", "CSV", "SVG"].map((f) => (
              <option key={f} value={f}>
                {f === "전체" ? "전체 파일 형식" : f}
              </option>
            ))}
          </select>
        </div>
        <div className="result-count" aria-live="polite">
          총 <strong>{files.length}</strong>개의 첨부자료
        </div>
        {files.length ? (
          <div className="table-scroll">
            <table className="files-table">
              <thead>
                <tr>
                  <th>파일명</th>
                  <th>관련 공지사항</th>
                  <th>발송일</th>
                  <th>다운로드</th>
                </tr>
              </thead>
              <tbody>
                {files.map((f) => (
                  <tr key={f.id}>
                    <td>
                      <div className="file-cell">
                        <span className="file-icon">{f.format}</span>
                        <div>
                          <strong>{f.name}</strong>
                          <small>{f.size} · 샘플 파일</small>
                        </div>
                      </div>
                    </td>
                    <td>
                      <Link
                        className="related-notice"
                        href={`/notices/${f.notice.id}`}
                      >
                        {f.notice.title}
                      </Link>
                    </td>
                    <td className="date-cell">
                      {f.notice.sentAt.replaceAll("-", ".")}
                    </td>
                    <td>
                      <DownloadLink file={f} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <Empty
            title="검색 결과가 없습니다"
            text="검색어나 파일 형식을 변경해 보세요."
          />
        )}
      </section>
      <div className="sample-note">
        모든 파일은 다운로드 기능 확인용 샘플입니다. 실제 제출 양식이 아닙니다.
      </div>
    </>
  );
}
