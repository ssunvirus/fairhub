"use client";
import { useStore } from "@/lib/store";
import { PageHeading } from "./common";
export function SettingsPage() {
  const s = useStore();
  return (
    <>
      <PageHeading
        eyebrow="YOUR WORKSPACE PREFERENCES"
        title="설정"
        description="갤러리 정보와 시연 환경을 확인하고 알림을 설정하세요."
      />
      <div className="settings-grid">
        <section className="panel settings-panel">
          <h2>갤러리 및 사용자 정보</h2>
          <p className="muted">시연용 가상 프로필입니다.</p>
          <div className="settings-profile">
            <span className="avatar large">서</span>
            <div>
              <h3>서연 갤러리</h3>
              <span>한국화랑협회 회원 갤러리 · 가상</span>
            </div>
          </div>
          <dl className="profile-fields">
            <div>
              <dt>담당자</dt>
              <dd>김서연</dd>
            </div>
            <div>
              <dt>이메일</dt>
              <dd>gallery@example.com</dd>
            </div>
            <div>
              <dt>연락처</dt>
              <dd>02-0000-0000 (가상)</dd>
            </div>
            <div>
              <dt>참가 미술제</dt>
              <dd>2027 화랑미술제</dd>
            </div>
          </dl>
        </section>
        <div>
          <section className="panel settings-panel">
            <h2>알림 설정</h2>
            <p className="muted">
              설정 상태만 저장됩니다. 실제 알림은 발송되지 않습니다.
            </p>
            <Toggle
              title="새 공지 이메일 알림"
              description="새로운 공지가 등록되면 알려드립니다."
              checked={s.preferences.email}
              disabled={!s.ready}
              onChange={() =>
                s.updatePreferences({ email: !s.preferences.email })
              }
            />
            <Toggle
              title="마감 일정 알림"
              description="다가오는 제출 및 신청 마감을 알려드립니다."
              checked={s.preferences.deadline}
              disabled={!s.ready}
              onChange={() =>
                s.updatePreferences({ deadline: !s.preferences.deadline })
              }
            />
          </section>
          <section className="panel settings-panel demo-settings">
            <h2>시연 환경</h2>
            <Toggle
              title="시연 기준일 사용"
              description="2027년 2월 15일을 기준으로 D-Day를 표시합니다. 해제하면 한국 시간의 실제 날짜를 사용합니다."
              checked={s.preferences.demoMode}
              disabled={!s.ready}
              onChange={() =>
                s.updatePreferences({ demoMode: !s.preferences.demoMode })
              }
            />
            <p className="sample-note">
              변경 사항은 이 브라우저에 자동 저장됩니다.
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
function Toggle({
  title,
  description,
  checked,
  disabled,
  onChange,
}: {
  title: string;
  description: string;
  checked: boolean;
  disabled: boolean;
  onChange: () => void;
}) {
  return (
    <div className="setting-row">
      <div>
        <strong>{title}</strong>
        <p>{description}</p>
      </div>
      <button
        role="switch"
        aria-label={title}
        aria-checked={checked}
        disabled={disabled}
        className={`toggle ${checked ? "on" : ""}`}
        onClick={onChange}
      >
        <span />
      </button>
    </div>
  );
}
