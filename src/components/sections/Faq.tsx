"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "@phosphor-icons/react";
import { faqs } from "@/lib/data";
import { Section, Eyebrow } from "../ui";
import { Reveal } from "../motion/Reveal";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <Section id="faq">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Eyebrow>자주 묻는 질문</Eyebrow>
          <Reveal>
            <h2 className="mt-4 text-3xl font-bold leading-snug tracking-tight text-ink md:text-[2.4rem]">
              궁금한 점을
              <br />
              먼저 확인하세요
            </h2>
            <p className="mt-4 text-[14.5px] leading-relaxed text-ink-soft">
              더 자세한 내용은 문의 유형별로 남겨주시면 담당자가 안내드립니다.
            </p>
          </Reveal>
        </div>

        <div className="divide-y divide-line border-y border-line">
          {faqs.map((f, i) => {
            const on = open === i;
            return (
              <div key={i}>
                <button
                  onClick={() => setOpen(on ? null : i)}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left"
                  aria-expanded={on}
                >
                  <span className="flex items-baseline gap-3">
                    <span className="font-display text-sm font-semibold tabular-nums text-leaf/70">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[16px] font-semibold text-ink md:text-[17px]">
                      {f.q}
                    </span>
                  </span>
                  <motion.span
                    animate={{ rotate: on ? 45 : 0 }}
                    transition={{ type: "spring", stiffness: 300, damping: 22 }}
                    className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-colors ${
                      on
                        ? "border-leaf-deep bg-leaf-deep text-white"
                        : "border-line text-ink-soft"
                    }`}
                  >
                    <Plus size={16} weight="bold" />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {on && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-[62ch] pb-6 pl-8 text-[14.5px] leading-relaxed text-ink-soft">
                        {f.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
