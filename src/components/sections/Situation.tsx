import Image from "next/image";
import { painPoints } from "@/lib/data";
import { Section, Eyebrow } from "../ui";
import { Reveal, RevealGroup, RevealChild } from "../motion/Reveal";

export function Situation() {
  return (
    <Section id="situation" className="bg-paper">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div className="relative">
          <Reveal className="relative aspect-4/5 overflow-hidden rounded-[2rem] border border-line/60 sm:aspect-4/3 lg:sticky lg:top-28 lg:aspect-4/5">
            <Image
              src="/img/situation.jpg"
              alt="바쁜 업무 중 책상 위에 놓인 신선한 샐러드와 통밀 랩 도시락"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
            />
            <div className="absolute bottom-4 left-4 right-4 rounded-2xl border border-white/40 bg-ink/35 p-4 backdrop-blur-md">
              <p className="text-sm font-medium leading-relaxed text-white">
                한 번의 주문보다
                <br />
                지속 가능한 식사 루틴을 설계합니다.
              </p>
            </div>
          </Reveal>
        </div>

        <div className="flex flex-col justify-center">
          <Eyebrow>왜 이어가기 어려울까</Eyebrow>
          <Reveal>
            <h2 className="mt-4 text-3xl font-bold leading-snug tracking-tight text-ink md:text-[2.4rem]">
              메뉴가 없어서가 아니라,
              <br />
              매번 선택하고 준비해야 하기 때문입니다.
            </h2>
          </Reveal>

          <RevealGroup className="mt-8 divide-y divide-line border-t border-line">
            {painPoints.map((p, i) => (
              <RevealChild
                key={i}
                className="flex items-start gap-4 py-4"
              >
                <span className="font-display mt-0.5 text-sm font-semibold text-leaf/70 tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="text-[15px] leading-relaxed text-ink-soft md:text-base">
                  {p}
                </p>
              </RevealChild>
            ))}
          </RevealGroup>
        </div>
      </div>
    </Section>
  );
}
