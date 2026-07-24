import Image from "next/image";
import { ArrowUpRight, ChatCircleDots, NotePencil } from "@phosphor-icons/react/dist/ssr";
import { contentStories } from "@/lib/data";
import { Section, SectionHeading } from "../ui";
import { Reveal, RevealGroup, RevealChild } from "../motion/Reveal";

export function Content() {
  const [feature, ...guides] = contentStories;

  return (
    <Section id="content">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <SectionHeading
          eyebrow="콘텐츠 · 리뷰"
          title={
            <>
              식단을 사는 곳을 넘어
              <br />
              꾸준히 이어가는 방법
            </>
          }
        />
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        {/* feature story */}
        <Reveal className="group relative overflow-hidden rounded-[2rem] border border-line/60">
          <div className="relative aspect-16/11 overflow-hidden">
            <Image
              src="/img/content.jpg"
              alt="창가 식탁에서 샐러드와 차를 곁들이며 식단 기록을 보는 모습"
              fill
              sizes="(max-width: 1024px) 100vw, 55vw"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent" />
          </div>
          <div className="absolute inset-x-0 bottom-0 p-7">
            <span className="rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur">
              {feature.tag}
            </span>
            <h3 className="mt-3 text-2xl font-bold text-white md:text-[1.7rem]">
              {feature.title}
            </h3>
            <p className="mt-2 max-w-md text-[14px] leading-relaxed text-white/75">
              {feature.desc}
            </p>
          </div>
        </Reveal>

        {/* guides + record */}
        <div className="flex flex-col gap-4">
          <RevealGroup className="flex flex-col gap-4">
            {guides.map((g) => (
              <RevealChild key={g.title}>
                <a
                  href="#"
                  className="group flex items-start justify-between gap-4 rounded-2xl border border-line bg-paper p-5 transition-colors hover:border-leaf/50"
                >
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-widest text-leaf/80">
                      {g.tag}
                    </span>
                    <h4 className="mt-1 text-[16px] font-bold text-ink">
                      {g.title}
                    </h4>
                    <p className="mt-1 text-[13px] leading-relaxed text-ink-soft">
                      {g.desc}
                    </p>
                  </div>
                  <ArrowUpRight
                    size={18}
                    className="mt-1 shrink-0 text-stone transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-leaf-deep"
                  />
                </a>
              </RevealChild>
            ))}
          </RevealGroup>

          {/* record + review placeholder */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-line bg-leaf-soft/60 p-5">
              <NotePencil size={22} className="text-leaf-deep" />
              <h4 className="mt-3 text-[15px] font-bold text-ink">식단 기록</h4>
              <p className="mt-1 text-[13px] leading-relaxed text-ink-soft">
                받은 메뉴와 만족도, 선호 재료를 기록해 다음 선택에 활용합니다.
              </p>
            </div>
            <div className="rounded-2xl border border-dashed border-line p-5">
              <ChatCircleDots size={22} className="text-stone" />
              <h4 className="mt-3 text-[15px] font-bold text-ink">고객 리뷰</h4>
              <p className="mt-1 text-[13px] leading-relaxed text-ink-soft">
                실제 구매가 확인된 후기만 노출합니다. 가상 평점은 사용하지
                않습니다.
              </p>
              <p className="mt-2 text-[11px] text-stone">준비 중</p>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
