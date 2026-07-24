"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  MagnifyingGlass,
  Pepper,
  Leaf,
  X,
  Fire,
  Barbell,
  Clock,
  Package,
} from "@phosphor-icons/react";
import { menu, categories, type MenuItem } from "@/lib/data";
import { Section, SectionHeading } from "../ui";

const allergenList = ["난류", "우유", "밀", "대두", "견과류"];

export function Menu() {
  const [cat, setCat] = useState("전체");
  const [query, setQuery] = useState("");
  const [veganOnly, setVeganOnly] = useState(false);
  const [mildOnly, setMildOnly] = useState(false);
  const [exclude, setExclude] = useState<string[]>([]);

  const toggleExclude = (a: string) =>
    setExclude((p) => (p.includes(a) ? p.filter((x) => x !== a) : [...p, a]));

  const results = useMemo(() => {
    return menu.filter((m) => {
      if (cat !== "전체" && m.category !== cat) return false;
      if (veganOnly && !m.vegan) return false;
      if (mildOnly && m.spicy > 0) return false;
      if (exclude.some((a) => m.allergens.includes(a))) return false;
      if (query.trim()) {
        const q = query.trim().toLowerCase();
        if (
          !m.name.toLowerCase().includes(q) &&
          !m.ingredients.toLowerCase().includes(q)
        )
          return false;
      }
      return true;
    });
  }, [cat, query, veganOnly, mildOnly, exclude]);

  const clearAll = () => {
    setCat("전체");
    setQuery("");
    setVeganOnly(false);
    setMildOnly(false);
    setExclude([]);
  };

  return (
    <Section id="menu" className="bg-paper">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <SectionHeading
          eyebrow="메뉴 구성"
          title={
            <>
              매주 달라지는 메뉴를
              <br />
              한눈에 비교합니다
            </>
          }
          desc="이미지 반복보다 메뉴별 핵심 차이를 텍스트와 정보로 빠르게 비교하도록 구성했습니다."
        />
        <p className="shrink-0 text-[12px] text-stone">
          ※ 중량·열량·가격은 포트폴리오용 예시 데이터입니다.
        </p>
      </div>

      {/* controls */}
      <div className="mt-10 flex flex-col gap-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-1.5">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`rounded-full border px-4 py-2 text-[13px] font-medium transition-all active:scale-95 ${
                  cat === c
                    ? "border-leaf-deep bg-leaf-deep text-white"
                    : "border-line bg-cream text-ink-soft hover:border-leaf/60"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-64">
            <MagnifyingGlass
              size={17}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone"
            />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="메뉴·재료 검색"
              className="w-full rounded-full border border-line bg-cream py-2.5 pl-10 pr-4 text-sm text-ink outline-none transition-colors placeholder:text-stone focus:border-leaf-deep"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 border-t border-line pt-4">
          <span className="text-[12px] font-medium text-stone">필터</span>
          <FilterToggle active={veganOnly} onClick={() => setVeganOnly((v) => !v)}>
            <Leaf size={14} weight={veganOnly ? "fill" : "regular"} /> 비건
          </FilterToggle>
          <FilterToggle active={mildOnly} onClick={() => setMildOnly((v) => !v)}>
            <Pepper size={14} weight={mildOnly ? "fill" : "regular"} /> 안 매운맛
          </FilterToggle>
          <span className="ml-1 text-[12px] text-stone">알레르기 제외</span>
          {allergenList.map((a) => (
            <FilterToggle
              key={a}
              active={exclude.includes(a)}
              onClick={() => toggleExclude(a)}
              danger
            >
              {a}
            </FilterToggle>
          ))}
          {(veganOnly || mildOnly || exclude.length > 0 || cat !== "전체" || query) && (
            <button
              onClick={clearAll}
              className="ml-auto inline-flex items-center gap-1 text-[12px] font-medium text-clay hover:underline"
            >
              <X size={13} /> 초기화
            </button>
          )}
        </div>
      </div>

      {/* results */}
      <div className="mt-8">
        <AnimatePresence mode="popLayout">
          {results.length === 0 ? (
            <EmptyState onReset={clearAll} />
          ) : (
            <motion.div
              layout
              className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
            >
              {results.map((m) => (
                <MenuCard key={m.id} item={m} />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Section>
  );
}

function FilterToggle({
  children,
  active,
  onClick,
  danger,
}: {
  children: React.ReactNode;
  active: boolean;
  onClick: () => void;
  danger?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center gap-1 rounded-full border px-3 py-1.5 text-[12px] font-medium transition-all active:scale-95 ${
        active
          ? danger
            ? "border-clay bg-clay/10 text-clay"
            : "border-leaf-deep bg-leaf-soft text-leaf-deep"
          : "border-line bg-cream text-ink-soft hover:border-leaf/50"
      }`}
    >
      {children}
    </button>
  );
}

function MenuCard({ item }: { item: MenuItem }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ type: "spring", stiffness: 120, damping: 20 }}
      className="group flex flex-col overflow-hidden rounded-3xl border border-line/70 bg-cream transition-shadow hover:shadow-[0_20px_40px_-24px_rgba(34,33,28,0.4)]"
    >
      <div className="relative aspect-4/3 overflow-hidden">
        <Image
          src={item.img}
          alt={`${item.name} — ${item.ingredients}`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 30vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-cream/90 px-2.5 py-1 text-[11px] font-semibold text-leaf-deep backdrop-blur">
          {item.category}
        </span>
        {item.vegan && (
          <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-leaf-deep/90 px-2 py-1 text-[10px] font-semibold text-white">
            <Leaf size={11} weight="fill" /> 비건
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-bold text-ink">{item.name}</h3>
        <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-ink-soft">
          {item.ingredients}
        </p>

        <div className="mt-4 grid grid-cols-3 gap-2 border-y border-line py-3 text-center">
          <Metric icon={<Package size={13} />} label="중량" value={item.weight} />
          <Metric icon={<Fire size={13} />} label="열량" value={`${item.kcal}`} />
          <Metric icon={<Barbell size={13} />} label="단백질" value={`${item.protein}g`} />
        </div>

        <div className="mt-3 flex items-center gap-1.5 text-[12px] text-stone">
          <Clock size={13} />
          {item.storage}
        </div>
        <div className="mt-1 text-[12px] text-stone">
          알레르기{" "}
          {item.allergens.length ? (
            <span className="text-clay">{item.allergens.join(" · ")}</span>
          ) : (
            <span className="text-leaf-deep">해당 없음</span>
          )}
        </div>

        <div className="mt-4 flex items-end justify-between pt-1">
          <div>
            <span className="font-display text-xl font-bold tabular-nums text-ink">
              {item.price.toLocaleString()}
            </span>
            <span className="text-[12px] text-stone">원</span>
            <span className="ml-1 text-[10px] text-stone">(예시)</span>
          </div>
          <span className="text-[11px] text-stone">배송 가능 화–토</span>
        </div>
      </div>
    </motion.article>
  );
}

function Metric({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex flex-col items-center gap-0.5">
      <span className="text-stone">{icon}</span>
      <span className="font-display text-sm font-semibold tabular-nums text-ink">
        {value}
      </span>
      <span className="text-[10px] text-stone">{label}</span>
    </div>
  );
}

function EmptyState({ onReset }: { onReset: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-line py-20 text-center"
    >
      <div className="grid h-14 w-14 place-items-center rounded-full bg-leaf-soft text-leaf-deep">
        <MagnifyingGlass size={24} />
      </div>
      <p className="mt-4 text-base font-semibold text-ink">
        조건에 맞는 메뉴가 없습니다
      </p>
      <p className="mt-1 max-w-xs text-sm text-ink-soft">
        알레르기 제외나 필터 조건을 줄이면 더 많은 메뉴를 확인할 수 있습니다.
      </p>
      <button
        onClick={onReset}
        className="mt-5 rounded-full bg-leaf-deep px-5 py-2.5 text-sm font-semibold text-white transition-transform active:scale-95"
      >
        필터 초기화
      </button>
    </motion.div>
  );
}
