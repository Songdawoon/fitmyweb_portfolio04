import { positioning } from "@/lib/data";
import { Section, Eyebrow } from "../ui";
import { LeafMark } from "../Logo";
import { Reveal, RevealGroup, RevealChild } from "../motion/Reveal";

export function Brand() {
  return (
    <Section id="brand" className="bg-cream">
      {/* naming block */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
        <div>
          <Eyebrow>브랜드 소개</Eyebrow>
          <Reveal>
            <div className="mt-6 flex items-center gap-3">
              <LeafMark className="h-9 w-9 text-leaf-deep" />
              <div className="flex flex-col leading-none">
                <span className="text-2xl font-bold tracking-tight text-ink">
                  밀리프 키친
                </span>
                <span className="font-display mt-1 text-[11px] font-medium uppercase tracking-[0.3em] text-stone">
                  Mealleaf Kitchen
                </span>
              </div>
            </div>
            <p className="mt-6 max-w-[48ch] text-[15px] leading-relaxed text-ink-soft">
              <span className="font-semibold text-ink">MEAL</span>과{" "}
              <span className="font-semibold text-ink">LEAF</span>를 결합해,
              채소 중심의 가벼움과 한 끼 식사의 든든함을 함께 담은 이름입니다.
              건강식을 특별한 날의 선택이 아니라 매일 반복할 수 있는 편리한 식사
              루틴으로 만드는 브랜드를 지향합니다.
            </p>
          </Reveal>

          <Reveal delay={0.05}>
            <blockquote className="mt-8 rounded-3xl bg-leaf-deep p-7 text-white">
              <p className="text-xl font-bold leading-snug md:text-2xl">
                채우는 포만감,
                <br />
                이어지는 건강 루틴
              </p>
              <p className="mt-3 text-[14px] leading-relaxed text-white/70">
                신선한 재료와 균형 잡힌 구성으로 매일 부담 없이 이어가는 한 끼를
                만듭니다.
              </p>
            </blockquote>
          </Reveal>
        </div>

        {/* positioning */}
        <div>
          <p className="text-[12px] font-semibold uppercase tracking-widest text-stone">
            포지셔닝
          </p>
          <RevealGroup className="mt-5 flex flex-col">
            {positioning.map((p, i) => (
              <RevealChild key={i}>
                <div className="flex gap-4 border-t border-line py-4 last:border-b">
                  <span className="font-display text-sm font-semibold tabular-nums text-leaf/70">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="text-[14.5px] leading-relaxed text-ink-soft">
                    {p}
                  </p>
                </div>
              </RevealChild>
            ))}
          </RevealGroup>
        </div>
      </div>

      <Reveal className="mt-10 rounded-2xl border border-dashed border-line bg-paper/60 p-4 text-center text-[12.5px] text-stone">
        ※ 밀리프 키친은 마이핏웹 포트폴리오를 위한 가상 브랜드이며 실제
        식품업체가 아닙니다.
      </Reveal>
    </Section>
  );
}
