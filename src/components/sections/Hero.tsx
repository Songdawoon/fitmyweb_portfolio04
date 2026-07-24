"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Sparkle } from "@phosphor-icons/react";
import { MagneticButton } from "../motion/MagneticButton";

const goals = [
  { key: "균형식", label: "균형 잡힌 일상", plan: "데일리 밸런스" },
  { key: "식단 관리", label: "열량·식사량 관리", plan: "라이트 컨트롤" },
  { key: "단백질 강화", label: "단백질 강화", plan: "프로틴 플러스" },
  { key: "가벼운 식사", label: "가벼운 아침·점심", plan: "브런치 루틴" },
];
const freqs = ["주 2회", "주 3회", "주 5회"];
const days = ["화", "수", "목", "금", "토"];

export function Hero() {
  const [goal, setGoal] = useState(0);
  const [freq, setFreq] = useState(1);
  const [day, setDay] = useState(1);

  const secondary = [
    { label: "이번 주 메뉴 보기", href: "#menu" },
    { label: "정기배송 시작", href: "#subscription" },
    { label: "오피스 주문 문의", href: "#office" },
  ];

  return (
    <section
      id="top"
      className="relative overflow-hidden pt-28 pb-16 md:pt-36 md:pb-24"
    >
      {/* soft ambient blobs */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-leaf-soft blur-3xl opacity-60" />

      <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-10 px-5 md:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-6">
        {/* LEFT — copy */}
        <div className="relative z-10">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-paper/70 px-4 py-1.5 text-[12px] font-medium text-ink-soft"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-leaf" />
            샐러드 · 샌드위치 · 밸런스 도시락 · 오피스 케이터링
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="text-[2.6rem] font-bold leading-[1.05] tracking-tight text-ink sm:text-5xl md:text-6xl"
          >
            매일 먹을 수 있어야
            <br />
            <span className="text-leaf-deep">건강한 한 끼</span>입니다.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12 }}
            className="mt-6 max-w-[46ch] text-base leading-relaxed text-ink-soft md:text-lg"
          >
            신선함은 기본, 포만감과 식사 균형까지 생각한 정기배송.
            개인 정기배송과 기업·단체 주문을 나눠, 필요한 방식으로 빠르게
            시작할 수 있습니다.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <MagneticButton href="#diagnosis" variant="solid">
              내 식사 플랜 찾기
              <ArrowRight size={16} weight="bold" />
            </MagneticButton>
            {secondary.map((s) => (
              <a
                key={s.href}
                href={s.href}
                className="group inline-flex items-center gap-1 rounded-full border border-line bg-paper/60 px-4 py-2.5 text-[13px] font-medium text-ink-soft transition-all hover:border-leaf-deep hover:text-leaf-deep"
              >
                {s.label}
                <ArrowUpRight
                  size={14}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            ))}
          </motion.div>
        </div>

        {/* RIGHT — image + floating finder */}
        <div className="relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="relative aspect-4/3 overflow-hidden rounded-[2rem] border border-line/60 shadow-[0_30px_60px_-25px_rgba(34,33,28,0.35)]"
          >
            <Image
              src="/img/hero.jpg"
              alt="신선한 채소와 곡물, 단백질을 균형 있게 담은 밀리프 키친의 한 끼 구성"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/25 via-transparent to-transparent" />
          </motion.div>

          <QuickFinder
            goal={goal}
            setGoal={setGoal}
            freq={freq}
            setFreq={setFreq}
            day={day}
            setDay={setDay}
          />
        </div>
      </div>
    </section>
  );

  function QuickFinder({
    goal,
    setGoal,
    freq,
    setFreq,
    day,
    setDay,
  }: {
    goal: number;
    setGoal: (n: number) => void;
    freq: number;
    setFreq: (n: number) => void;
    day: number;
    setDay: (n: number) => void;
  }) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.35 }}
        className="relative z-20 mx-auto -mt-10 w-[92%] rounded-3xl border border-white/50 bg-paper/85 p-5 backdrop-blur-xl shadow-[0_20px_45px_-20px_rgba(34,33,28,0.4),inset_0_1px_0_rgba(255,255,255,0.6)] md:absolute md:-bottom-12 md:-left-6 md:mx-0 md:mt-0 md:w-[74%]"
      >
        <p className="mb-3 flex items-center gap-1.5 text-[12px] font-semibold text-leaf-deep">
          <Sparkle size={14} weight="fill" />
          30초 만에 맞는 플랜 찾기
        </p>

        <Field label="식사 목적">
          <div className="grid grid-cols-2 gap-1.5">
            {goals.map((g, i) => (
              <Chip key={g.key} active={goal === i} onClick={() => setGoal(i)}>
                {g.label}
              </Chip>
            ))}
          </div>
        </Field>

        <div className="mt-3 grid grid-cols-2 gap-3">
          <Field label="주당 횟수">
            <div className="flex gap-1.5">
              {freqs.map((f, i) => (
                <Chip key={f} active={freq === i} onClick={() => setFreq(i)}>
                  {f}
                </Chip>
              ))}
            </div>
          </Field>
          <Field label="배송 요일">
            <div className="flex gap-1">
              {days.map((d, i) => (
                <Chip key={d} active={day === i} onClick={() => setDay(i)} tight>
                  {d}
                </Chip>
              ))}
            </div>
          </Field>
        </div>

        <div className="mt-4 flex items-center justify-between rounded-2xl bg-leaf-soft/70 px-4 py-3">
          <div>
            <p className="text-[11px] text-stone">추천 플랜</p>
            <p className="text-sm font-bold text-leaf-deep">
              {goals[goal].plan}
              <span className="ml-1.5 font-medium text-ink-soft">
                · {freqs[freq]} · {days[day]}요일
              </span>
            </p>
          </div>
          <a
            href="#diagnosis"
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-leaf-deep text-white transition-transform hover:scale-105 active:scale-95"
            aria-label="추천 플랜 자세히 보기"
          >
            <ArrowRight size={16} weight="bold" />
          </a>
        </div>
      </motion.div>
    );
  }
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <span className="text-[11px] font-medium text-stone">{label}</span>
      {children}
    </div>
  );
}

function Chip({
  children,
  active,
  onClick,
  tight,
}: {
  children: React.ReactNode;
  active: boolean;
  onClick: () => void;
  tight?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      className={`rounded-full border text-[12px] font-medium transition-all active:scale-95 ${
        tight ? "h-8 w-8" : "px-2.5 py-1.5"
      } ${
        active
          ? "border-leaf-deep bg-leaf-deep text-white"
          : "border-line bg-paper text-ink-soft hover:border-leaf/60"
      }`}
    >
      {children}
    </button>
  );
}
