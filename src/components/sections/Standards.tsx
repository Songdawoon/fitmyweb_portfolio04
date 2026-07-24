import Image from "next/image";
import { standards } from "@/lib/data";
import { Section, Eyebrow } from "../ui";
import { Reveal, RevealGroup, RevealChild } from "../motion/Reveal";

export function Standards() {
  return (
    <Section id="standards" className="bg-leaf-deep text-white">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
        {/* left — statement + image */}
        <div className="flex flex-col">
          <Eyebrow>
            <span className="text-leaf/90">밀리프의 기준</span>
          </Eyebrow>
          <Reveal>
            <h2 className="mt-4 text-3xl font-bold leading-snug tracking-tight md:text-[2.4rem]">
              매일 먹는 음식일수록
              <br />
              기본이 분명해야 합니다.
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="mt-8 grow">
            <div className="relative aspect-4/3 overflow-hidden rounded-[2rem] border border-white/10">
              <Image
                src="/img/standards.jpg"
                alt="밝은 주방에서 손질 중인 신선한 채소와 곡물 재료"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-leaf-deep/50 to-transparent" />
            </div>
          </Reveal>
        </div>

        {/* right — standards list */}
        <RevealGroup className="flex flex-col justify-center divide-y divide-white/12">
          {standards.map((s) => (
            <RevealChild key={s.no}>
              <div className="group flex gap-5 py-5 first:pt-0">
                <span className="font-display text-2xl font-semibold tabular-nums text-white/35 transition-colors group-hover:text-leaf">
                  {s.no}
                </span>
                <div>
                  <h3 className="text-lg font-bold text-white">{s.title}</h3>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-white/70">
                    {s.desc}
                  </p>
                </div>
              </div>
            </RevealChild>
          ))}
        </RevealGroup>
      </div>
    </Section>
  );
}
