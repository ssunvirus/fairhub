export const categories = [
  "참가 신청",
  "제출 서류",
  "부스 운영",
  "전시 운영",
  "일정 변경",
  "기타 안내",
] as const;
export type Category = (typeof categories)[number];
export interface Attachment {
  id: string;
  name: string;
  format: "CSV" | "TXT" | "SVG";
  size: string;
  url: string;
}
export interface Notice {
  id: string;
  title: string;
  category: Category;
  sentAt: string;
  sender: string;
  summary: string[];
  body: string;
  attachments: Attachment[];
  important: boolean;
}
export interface FairEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  endDate?: string;
  category: Category;
  noticeId: string;
  description: string;
  location: string;
}
export interface Preferences {
  email: boolean;
  deadline: boolean;
  demoMode: boolean;
}
