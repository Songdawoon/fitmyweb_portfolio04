"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  MapPin,
  MagnifyingGlass,
  Snowflake,
  Truck,
  Prohibit,
} from "@phosphor-icons/react";
import { deliveryInfo } from "@/lib/data";
import { Section, SectionHeading } from "../ui";
import { Reveal } from "../motion/Reveal";

type ZoneResult = {
  type: "dawn" | "standard" | "none";
  label: string;
  detail: string;
};

const weekdays = ["월", "화", "수", "목", "금", "토", "일"];
// 화–토 배송 가능(index 1..5), 월/일 휴무
const deliverable = [1, 2, 3, 4, 5];

export function Delivery() {
  const [addr, setAddr] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ZoneResult | null>(null);

  const lookup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!addr.trim()) return;
    setLoading(true);
    setResult(null);
    // 데모: 실제 배송권역 API 연동 자리표시자
    setTimeout(() => {
      const s = addr.trim();
      const dawn = /(서울|강남|송파|마포|성동|용산|영등포)/.test(s);
      const none = /(제주|울릉|도서|산간)/.test(s);
      setResult(
        none
          ? {
              type: "none",
              label: "배송 불가 지역",
              detail: "도서·산간 지역은 현재 정기배송이 어렵습니다.",
            }
          : dawn
            ? {
                type: "dawn",
                label: "새벽배송 가능",
                detail: "전일 오후 마감 · 다음 날 오전 7시 이전 도착(예시)",
              }
            : {
                type: "standard",
                label: "일반배송 가능",
                detail: "주문 마감 후 지정 요일 낮 시간대 도착(예시)",
              },
      );
      setLoading(false);
    }, 900);
  };

  return (
    <Section id="delivery" className="bg-paper">
      <SectionHeading
        eyebrow="배송 안내"
        title={
          <>
            주문 전에 도착일과
            <br />
            보관방법을 정확하게 확인합니다
          </>
        }
        desc="지역·요일별 조건을 정확하게 관리하며, 운영하지 않는 배송방식은 임의로 표시하지 않습니다."
      />

      <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        {/* LEFT — lookup + calendar */}
        <div className="flex flex-col gap-6">
          <div className="rounded-[1.75rem] border border-line bg-cream p-6 md:p-7">
            <div className="flex items-center gap-2 text-leaf-deep">
              <MapPin size={18} weight="fill" />
              <h3 className="text-base font-bold text-ink">배송지역 조회</h3>
            </div>
            <p className="mt-1.5 text-[13px] text-ink-soft">
              주소 또는 우편번호로 새벽배송·일반배송·배송 불가 지역을 확인합니다.
            </p>

            <form onSubmit={lookup} className="mt-4 flex gap-2">
              <div className="relative flex-1">
                <MagnifyingGlass
                  size={17}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone"
                />
                <input
                  value={addr}
                  onChange={(e) => setAddr(e.target.value)}
                  placeholder="예: 서울 강남구 / 06236"
                  className="w-full rounded-full border border-line bg-paper py-3 pl-10 pr-4 text-sm outline-none transition-colors placeholder:text-stone focus:border-leaf-deep"
                />
              </div>
              <button
                type="submit"
                className="shrink-0 rounded-full bg-leaf-deep px-5 py-3 text-sm font-semibold text-white transition-transform active:scale-95"
              >
                조회
              </button>
            </form>

            <div className="mt-4 min-h-[76px]">
              <AnimatePresence mode="wait">
                {loading ? (
                  <motion.div
                    key="load"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-3 rounded-2xl border border-line bg-paper p-4"
                  >
                    <div className="h-9 w-9 shrink-0 animate-pulse rounded-full bg-line" />
                    <div className="flex-1 space-y-2">
                      <div className="h-3 w-24 animate-pulse rounded bg-line" />
                      <div className="h-2.5 w-40 animate-pulse rounded bg-line" />
                    </div>
                  </motion.div>
                ) : result ? (
                  <ZoneCard key={result.type} result={result} />
                ) : (
                  <p
                    key="idle"
                    className="rounded-2xl border border-dashed border-line bg-paper/50 p-4 text-[13px] text-stone"
                  >
                    주소를 입력하면 예시 배송권역 결과를 보여드립니다. (실제
                    권역 데이터는 [실제 정보 입력 필요])
                  </p>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* calendar */}
          <div className="rounded-[1.75rem] border border-line bg-cream p-6 md:p-7">
            <h3 className="text-base font-bold text-ink">주문 마감 · 배송 요일</h3>
            <p className="mt-1.5 text-[13px] text-ink-soft">
              배송일 전날 마감 기준의 예시입니다. 공휴일·휴무는 캘린더로 별도
              안내합니다.
            </p>
            <div className="mt-5 grid grid-cols-7 gap-1.5">
              {weekdays.map((d, i) => {
                const on = deliverable.includes(i);
                return (
                  <div
                    key={d}
                    className={`flex flex-col items-center gap-1.5 rounded-xl border py-3 ${
                      on
                        ? "border-leaf/40 bg-leaf-soft"
                        : "border-line bg-paper"
                    }`}
                  >
                    <span
                      className={`text-[13px] font-semibold ${
                        on ? "text-leaf-deep" : "text-stone"
                      }`}
                    >
                      {d}
                    </span>
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        on ? "bg-leaf-deep" : "bg-line"
                      }`}
                    />
                  </div>
                );
              })}
            </div>
            <div className="mt-4 flex items-center gap-4 text-[12px] text-stone">
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-leaf-deep" /> 배송 가능
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-line" /> 휴무(월·일)
              </span>
            </div>
          </div>
        </div>

        {/* RIGHT — image + info list */}
        <div className="flex flex-col gap-6">
          <Reveal className="relative aspect-16/10 overflow-hidden rounded-[1.75rem] border border-line/60">
            <Image
              src="/img/delivery.jpg"
              alt="아이스팩과 함께 냉장 상태로 포장된 친환경 배송 박스"
              fill
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
            />
          </Reveal>
          <ul className="divide-y divide-line border-y border-line">
            {deliveryInfo.map((d) => (
              <li key={d.title} className="flex gap-4 py-4">
                <span className="mt-0.5 h-2 w-2 shrink-0 rounded-full bg-leaf" />
                <div>
                  <h4 className="text-[15px] font-bold text-ink">{d.title}</h4>
                  <p className="mt-1 text-[13.5px] leading-relaxed text-ink-soft">
                    {d.desc}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}

function ZoneCard({ result }: { result: ZoneResult }) {
  const map = {
    dawn: { icon: <Snowflake size={20} weight="fill" />, tone: "text-leaf-deep bg-leaf-soft border-leaf/40" },
    standard: { icon: <Truck size={20} weight="fill" />, tone: "text-ink bg-cream border-line" },
    none: { icon: <Prohibit size={20} weight="fill" />, tone: "text-clay bg-clay/10 border-clay/30" },
  }[result.type];

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex items-center gap-3 rounded-2xl border p-4 ${map.tone}`}
    >
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/60">
        {map.icon}
      </span>
      <div>
        <p className="text-[14px] font-bold">{result.label}</p>
        <p className="text-[12.5px] opacity-80">{result.detail}</p>
      </div>
    </motion.div>
  );
}
