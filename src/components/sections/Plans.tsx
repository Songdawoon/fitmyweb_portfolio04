"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Fire, Barbell } from "@phosphor-icons/react";
import { plans } from "@/lib/data";
import { Section, SectionHeading } from "../ui";

export function Plans() {
  const [active, setActive] = useState(0);
  const plan = plans[active];

  return (
    <Section id="plans">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <SectionHeading
          eyebrow="식사 플랜"
          title={
            <>
              목적에 맞게 고르는
              <br />
              다섯 가지 식사 플랜
            </>
          }
          desc="든든한 일상식부터 식단 관리, 단백질 강화, 가벼운 브런치, 오피스 단체식까지. 생활 패턴에 맞는 구성을 선택합니다."
        />
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-[0.85fr_1.15fr]">
        {/* selector list */}
        <div className="flex flex-col">
          {plans.map((p, i) => {
            const on = i === active;
            return (
              <button
                key={p.id}
                onClick={() => setActive(i)}
                className="group relative border-t border-line py-5 text-left last:border-b"
              >
                {on && (
                  <motion.span
                    layoutId="plan-active"
                    className="absolute inset-y-0 -left-4 w-[3px] rounded-full bg-leaf-deep"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <div className="flex items-center gap-4">
                  <span
                    className={`font-display text-sm font-semibold tabular-nums transition-colors ${
                      on ? "text-leaf-deep" : "text-stone"
                    }`}
                  >
                    {p.no}
                  </span>
                  <div className="flex-1">
                    <div className="flex items-baseline gap-2">
                      <h3
                        className={`text-lg font-bold transition-colors ${
                          on ? "text-ink" : "text-ink-soft"
                        }`}
                      >
                        {p.name}
                      </h3>
                      <span className="font-display text-[11px] uppercase tracking-widest text-stone">
                        {p.english}
                      </span>
                    </div>
                    <AnimatePresence initial={false}>
                      {on && (
                        <motion.p
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden text-sm leading-relaxed text-ink-soft"
                        >
                          <span className="block pt-2">{p.desc}</span>
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                  <ArrowRight
                    size={18}
                    className={`shrink-0 transition-all ${
                      on
                        ? "translate-x-0 text-leaf-deep opacity-100"
                        : "-translate-x-2 text-stone opacity-0 group-hover:opacity-60"
                    }`}
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* preview panel */}
        <div className="relative min-h-[420px] overflow-hidden rounded-[2rem] border border-line/60 bg-paper">
          <AnimatePresence mode="wait">
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0"
            >
              <Image
                src={plan.img}
                alt={`${plan.name} 플랜의 대표 구성 예시`}
                fill
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" />
            </motion.div>
          </AnimatePresence>

          <div className="relative flex h-full min-h-[420px] flex-col justify-end p-6 md:p-8">
            <div className="flex flex-wrap gap-2">
              {plan.tags.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-white/30 bg-white/10 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-sm"
                >
                  {t}
                </span>
              ))}
            </div>
            <h3 className="mt-4 text-2xl font-bold text-white md:text-3xl">
              {plan.name}
            </h3>

            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/20 pt-4">
              <Stat icon={<Fire size={16} weight="fill" />} label="열량" value={plan.kcal} />
              <Stat icon={<Barbell size={16} weight="fill" />} label="단백질" value={plan.protein} />
              <span className="rounded-full bg-white/15 px-3 py-1 text-[12px] font-medium text-white">
                {plan.goal}
              </span>
              <a
                href="#diagnosis"
                className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-[13px] font-semibold text-leaf-deep transition-transform hover:scale-[1.03] active:scale-95"
              >
                이 플랜으로 시작
                <ArrowRight size={14} weight="bold" />
              </a>
            </div>
            <p className="mt-3 text-[11px] text-white/60">
              ※ 영양 수치는 포트폴리오용 예시이며 실제 메뉴 라벨을 따릅니다.
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}

function Stat({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-2 text-white">
      <span className="text-leaf/90">{icon}</span>
      <span className="text-[12px] text-white/70">{label}</span>
      <span className="font-display text-sm font-semibold tabular-nums">
        {value}
      </span>
    </div>
  );
}
