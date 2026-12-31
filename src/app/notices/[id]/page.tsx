import { notFound } from "next/navigation";
import { notices } from "@/data/mock";
import { NoticeDetail } from "@/components/notices";
export function generateStaticParams() {
  return notices.map((n) => ({ id: n.id }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return {
    title: notices.find((n) => n.id === id)?.title ?? "공지를 찾을 수 없습니다",
  };
}
export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const notice = notices.find((n) => n.id === id);
  if (!notice) notFound();
  return <NoticeDetail notice={notice} />;
}
