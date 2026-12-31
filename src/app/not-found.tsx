import Link from "next/link";
export default function NotFound() {
  return (
    <section className="panel empty">
      <div className="eyebrow">404 · PAGE NOT FOUND</div>
      <h1>페이지를 찾을 수 없습니다</h1>
      <p>주소를 확인하거나 공지 목록으로 돌아가 주세요.</p>
      <Link className="button primary" href="/notices">
        공지사항으로 이동
      </Link>
    </section>
  );
}
