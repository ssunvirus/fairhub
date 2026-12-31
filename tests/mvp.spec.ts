import { test, expect } from "@playwright/test";
test("공지 검색, 필터, 읽음과 즐겨찾기의 영속성", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "대시보드", exact: true }),
  ).toBeVisible();
  await page.goto("/notices");
  await expect(page.locator("tbody tr")).toHaveCount(24);
  await page
    .getByRole("textbox", { name: "공지 제목 또는 내용 검색" })
    .fill("출품 작품");
  await expect(page.locator("tbody tr")).toHaveCount(1);
  await page.getByRole("textbox").fill("");
  await page
    .getByRole("combobox", { name: "카테고리" })
    .selectOption("부스 운영");
  await expect(page.locator("tbody tr")).toHaveCount(5);
  await page.getByRole("button", { name: "필터 초기화" }).click();
  await page
    .getByRole("link", { name: "참가 갤러리 최종 정보 확인 및 수정 안내" })
    .click();
  await expect(page.getByText("읽은 공지입니다")).toBeVisible();
  await page
    .getByRole("button", { name: "즐겨찾기 추가", exact: true })
    .click();
  await page.getByRole("button", { name: "안 읽음으로 표시" }).click();
  await page.reload();
  await expect(
    page.getByRole("button", { name: "즐겨찾기 해제", exact: true }),
  ).toHaveAttribute("aria-pressed", "true");
  // 상세 페이지 재방문은 공지를 읽음으로 처리합니다.
  await expect(page.getByText("읽은 공지입니다")).toBeVisible();
  await page.getByRole("button", { name: "안 읽음으로 표시" }).click();
  await page.getByRole("link", { name: "공지사항 목록", exact: true }).click();
  await expect(page).toHaveURL("/notices");
  await page.reload();
  await expect(page.locator("tbody tr").first()).toContainText("미확인");
  await page.goto("/bookmarks");
  await expect(page.locator("tbody tr")).toHaveCount(1);
  await page
    .getByRole("button", { name: "즐겨찾기 해제", exact: true })
    .click();
  await expect(page.getByText("표시할 공지가 없습니다")).toBeVisible();
  expect(errors).toEqual([]);
});
test("캘린더 월 이동, 일정 상세, 첨부 다운로드, 설정 유지", async ({
  page,
}) => {
  await page.goto("/calendar");
  await expect(page.getByRole("heading", { name: "2027년 2월" })).toBeVisible();
  await page.getByRole("button", { name: "다음 달" }).click();
  await expect(page.getByRole("heading", { name: "2027년 3월" })).toBeVisible();
  await page.getByRole("button", { name: "이전 달" }).click();
  await page.locator(".calendar-event").first().click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).not.toBeVisible();
  await page.goto("/attachments");
  await page.getByRole("combobox", { name: "파일 형식" }).selectOption("CSV");
  await expect(page.locator("tbody tr")).toHaveCount(1);
  const pending = page.waitForEvent("download");
  await page
    .getByRole("link", { name: "출품작품_제출양식.csv 다운로드" })
    .click();
  const download = await pending;
  expect(download.suggestedFilename()).toBe("출품작품_제출양식.csv");
  expect(await download.failure()).toBeNull();
  await page.goto("/settings");
  await page.getByRole("switch", { name: "새 공지 이메일 알림" }).click();
  await page.reload();
  await expect(
    page.getByRole("switch", { name: "새 공지 이메일 알림" }),
  ).toHaveAttribute("aria-checked", "false");
  await page.getByRole("switch", { name: "시연 기준일 사용" }).click();
  await page.goto("/");
  await expect(page.locator(".today-label")).toContainText("오늘");
  await page.goto("/calendar");
  await expect(
    page.getByRole("heading", { name: "2026년 12월" }),
  ).toBeVisible();
});
test("화면 크기별 레이아웃 및 모든 경로", async ({ page }) => {
  await page.goto("/");
  await page.screenshot({
    path: "test-results/dashboard-desktop.png",
    fullPage: true,
  });
  for (const route of [
    "/notices",
    "/calendar",
    "/attachments",
    "/bookmarks",
    "/settings",
    "/notices/2",
  ]) {
    const response = await page.goto(route);
    expect(response?.status()).toBe(200);
    await expect(page.locator("h1")).toBeVisible();
  }
  await page.goto("/notices/does-not-exist");
  await expect(
    page.getByRole("heading", { name: "페이지를 찾을 수 없습니다" }),
  ).toBeVisible();
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expect
    .poll(() =>
      page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    )
    .toBeTruthy();
  await page.getByRole("button", { name: "메뉴 열기" }).click();
  await page.getByRole("link", { name: "주요 일정", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "주요 일정", exact: true }),
  ).toBeVisible();
  await page.screenshot({
    path: "test-results/calendar-mobile.png",
    fullPage: true,
  });
});
