import {
  Target,
  CalendarCheck,
  ForkKnife,
  Truck,
  SlidersHorizontal,
  BellRinging,
} from "@phosphor-icons/react/dist/ssr";
import { subscriptionSteps } from "@/lib/data";
import { Section, SectionHeading } from "../ui";
import { Reveal, RevealGroup, RevealChild } from "../motion/Reveal";

const icons = [
  Target,
  CalendarCheck,
  ForkKnife,
  Truck,
  SlidersHorizontal,
  BellRinging,
];

export function Subscription() {
  return (
    <Section id="subscription">
      <SectionHeading
        eyebrow="정기배송"
        title={
          <>
            내 일정에 맞게 고르고,
            <br />
            필요할 때 조정합니다
          </>
        }
        desc="여섯 단계로 시작하고, 배송 건너뛰기와 일정 변경은 마이페이지에서 언제든 처리합니다."
      />

      <RevealGroup className="mt-14 grid grid-cols-1 gap-x-8 gap-y-2 md:grid-cols-2 lg:grid-cols-3">
        {subscriptionSteps.map((s, i) => {
          const Icon = icons[i];
          return (
            <RevealChild key={s.step}>
              <div className="group relative flex gap-4 rounded-2xl p-5 transition-colors hover:bg-paper">
                <div className="flex flex-col items-center">
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-line bg-cream text-leaf-deep transition-colors group-hover:border-leaf-deep group-hover:bg-leaf-soft">
                    <Icon size={20} weight="regular" />
                  </div>
                  {i < subscriptionSteps.length - 1 && (
                    <span className="mt-2 hidden h-full w-px bg-line md:block" />
                  )}
                </div>
                <div className="pb-2">
                  <span className="font-display text-[11px] font-semibold uppercase tracking-[0.2em] text-leaf/80">
                    {s.step}
                  </span>
                  <h3 className="mt-1 text-lg font-bold text-ink">{s.title}</h3>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-ink-soft">
                    {s.desc}
                  </p>
                </div>
              </div>
            </RevealChild>
          );
        })}
      </RevealGroup>

      <Reveal className="mt-8 flex flex-col items-start gap-4 rounded-3xl bg-leaf-deep p-7 text-white md:flex-row md:items-center md:justify-between md:p-9">
        <div>
          <p className="text-lg font-bold md:text-xl">
            추천 구성으로 3분 만에 시작하기
          </p>
          <p className="mt-1.5 text-sm text-white/70">
            간단 진단으로 플랜·횟수·메뉴를 자동 구성하고, 이후 자유롭게 바꿀 수 있습니다.
          </p>
        </div>
        <a
          href="#diagnosis"
          className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-leaf-deep transition-transform hover:scale-[1.03] active:scale-95"
        >
          내 식사 플랜 찾기
        </a>
      </Reveal>
    </Section>
  );
}
