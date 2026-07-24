"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowLeft,
  ArrowClockwise,
  Check,
  Info,
} from "@phosphor-icons/react";
import { diagnosisQuestions, plans, menu } from "@/lib/data";
import { Section, SectionHeading } from "../ui";

const goalToPlan: Record<string, string> = {
  균형식: "daily",
  "식단 관리": "light",
  "단백질 강화": "protein",
  "가벼운 식사": "brunch",
};

export function Diagnosis() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);

  const total = diagnosisQuestions.length;
  const q = diagnosisQuestions[step];
  const current = answers[q?.id];

  const pick = (val: string) => {
    setAnswers((p) => ({ ...p, [q.id]: val }));
  };
  const next = () => {
    if (step < total - 1) setStep((s) => s + 1);
    else setDone(true);
  };
  const back = () => setStep((s) => Math.max(0, s - 1));
  const reset = () => {
    setStep(0);
    setAnswers({});
    setDone(false);
  };

  const result = buildResult(answers);

  return (
    <Section id="diagnosis" className="bg-paper">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            eyebrow="개인화 추천"
            title={
              <>
                오늘의 식사보다
                <br />
                나에게 맞는 루틴을 찾습니다
              </>
            }
            desc="입력한 조건을 기준으로 적합한 플랜을 추천하는 투명한 로직입니다. AI 진단처럼 과장하지 않습니다."
          />
          <div className="mt-6 flex items-start gap-2 rounded-2xl border border-line bg-cream p-4 text-[12.5px] leading-relaxed text-ink-soft">
            <Info size={16} className="mt-0.5 shrink-0 text-leaf-deep" />
            건강 상태나 질환에 대한 의료·영양 치료 기능이 아니라, 일반적인 식사
            선택을 돕는 서비스입니다.
          </div>
        </div>

        {/* interactive card */}
        <div className="relative overflow-hidden rounded-[2rem] border border-line bg-cream p-6 md:p-8">
          {/* progress */}
          <div className="mb-6 flex items-center gap-3">
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-line">
              <motion.div
                className="h-full rounded-full bg-leaf-deep"
                animate={{
                  width: done
                    ? "100%"
                    : `${((step + (current ? 1 : 0)) / total) * 100}%`,
                }}
                transition={{ type: "spring", stiffness: 120, damping: 20 }}
              />
            </div>
            <span className="font-display text-[12px] font-semibold tabular-nums text-stone">
              {done ? total : step + 1}/{total}
            </span>
          </div>

          <AnimatePresence mode="wait">
            {!done ? (
              <motion.div
                key={q.id}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              >
                <p className="font-display text-[12px] font-semibold uppercase tracking-widest text-leaf/80">
                  Q{step + 1}
                </p>
                <h3 className="mt-1 text-xl font-bold text-ink md:text-2xl">
                  {q.label}
                </h3>

                <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {q.options.map((o) => {
                    const on = current === o.value;
                    return (
                      <button
                        key={o.value}
                        onClick={() => pick(o.value)}
                        className={`flex items-center justify-between rounded-2xl border px-4 py-3.5 text-left text-[14px] font-medium transition-all active:scale-[0.98] ${
                          on
                            ? "border-leaf-deep bg-leaf-soft text-leaf-deep"
                            : "border-line bg-paper text-ink-soft hover:border-leaf/60"
                        }`}
                      >
                        {o.label}
                        <span
                          className={`grid h-5 w-5 place-items-center rounded-full border transition-all ${
                            on
                              ? "border-leaf-deep bg-leaf-deep text-white"
                              : "border-line"
                          }`}
                        >
                          {on && <Check size={12} weight="bold" />}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-7 flex items-center justify-between">
                  <button
                    onClick={back}
                    disabled={step === 0}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-stone transition-colors hover:text-ink disabled:opacity-0"
                  >
                    <ArrowLeft size={15} /> 이전
                  </button>
                  <button
                    onClick={next}
                    disabled={!current}
                    className="inline-flex items-center gap-2 rounded-full bg-leaf-deep px-6 py-3 text-sm font-semibold text-white transition-all active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    {step === total - 1 ? "결과 보기" : "다음"}
                    <ArrowRight size={15} weight="bold" />
                  </button>
                </div>
              </motion.div>
            ) : (
              <ResultView key="result" result={result} onReset={reset} />
            )}
          </AnimatePresence>
        </div>
      </div>
    </Section>
  );
}

function buildResult(answers: Record<string, string>) {
  const goal = answers.goal ?? "균형식";
  const freq = answers.frequency ?? "3";
  const planId = goalToPlan[goal] ?? "daily";
  const plan = plans.find((p) => p.id === planId) ?? plans[0];

  const combo = menu
    .filter((m) => m.goals.includes(goal))
    .slice(0, 3)
    .map((m) => m.name);
  const fallback = menu.slice(0, 3).map((m) => m.name);
  const menus = combo.length >= 2 ? combo : fallback;

  const avg = 11500;
  const monthly = Math.round((avg * Number(freq) * 4.3) / 100) * 100;

  return {
    plan,
    freq,
    menus,
    monthly,
    portion: answers.portion ?? "적당히",
    activity: answers.activity ?? "보통",
  };
}

function ResultView({
  result,
  onReset,
}: {
  result: ReturnType<typeof buildResult>;
  onReset: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="flex items-center gap-2 text-leaf-deep">
        <span className="grid h-6 w-6 place-items-center rounded-full bg-leaf-deep text-white">
          <Check size={13} weight="bold" />
        </span>
        <p className="text-[13px] font-semibold">추천 결과</p>
      </div>

      <h3 className="mt-3 text-2xl font-bold text-ink md:text-3xl">
        {result.plan.name}
        <span className="ml-2 font-display text-base font-medium text-stone">
          주 {result.freq}회
        </span>
      </h3>
      <p className="mt-2 text-[14px] leading-relaxed text-ink-soft">
        {result.plan.desc}
      </p>

      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <ResultStat label="권장 플랜" value={result.plan.name} />
        <ResultStat label="주당 횟수" value={`주 ${result.freq}회`} />
        <ResultStat label="영양 구성" value={result.plan.goal} />
        <ResultStat
          label="예상 월 비용"
          value={`${result.monthly.toLocaleString()}원`}
          note="예시"
        />
      </div>

      <div className="mt-4 rounded-2xl border border-line bg-paper p-4">
        <p className="text-[12px] font-medium text-stone">추천 메뉴 조합</p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {result.menus.map((m) => (
            <span
              key={m}
              className="rounded-full bg-leaf-soft px-3 py-1 text-[12.5px] font-medium text-leaf-deep"
            >
              {m}
            </span>
          ))}
        </div>
        <p className="mt-3 text-[12px] text-stone">
          주문 가능 배송일 · 화–토 (지역별 마감시간 상이)
        </p>
      </div>

      <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
        <a
          href="#subscription"
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-leaf-deep px-6 py-3.5 text-sm font-semibold text-white transition-transform active:scale-95"
        >
          이 구성으로 정기배송 시작
          <ArrowRight size={15} weight="bold" />
        </a>
        <button
          onClick={onReset}
          className="inline-flex items-center justify-center gap-1.5 rounded-full border border-line px-5 py-3.5 text-sm font-medium text-ink-soft transition-colors hover:border-leaf-deep hover:text-leaf-deep"
        >
          <ArrowClockwise size={15} /> 다시 진단
        </button>
      </div>
      <p className="mt-3 text-[11px] text-stone">
        ※ 비용·메뉴는 입력 조건 기반의 예시이며, 실제 주문 화면에서 확정됩니다.
      </p>
    </motion.div>
  );
}

function ResultStat({
  label,
  value,
  note,
}: {
  label: string;
  value: string;
  note?: string;
}) {
  return (
    <div className="rounded-2xl border border-line bg-paper p-3.5">
      <p className="text-[11px] text-stone">{label}</p>
      <p className="mt-1 text-[15px] font-bold leading-tight text-ink">
        {value}
        {note && <span className="ml-1 text-[10px] text-stone">({note})</span>}
      </p>
    </div>
  );
}
