"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Buildings, CheckCircle, ArrowRight } from "@phosphor-icons/react";
import { officeTargets, officeOrderTypes } from "@/lib/data";
import { Section, Eyebrow } from "../ui";
import { Reveal } from "../motion/Reveal";

export function Office() {
  return (
    <Section id="office">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
        {/* left */}
        <div className="flex flex-col">
          <Eyebrow>오피스 · 단체주문</Eyebrow>
          <Reveal>
            <h2 className="mt-4 text-3xl font-bold leading-snug tracking-tight text-ink md:text-[2.4rem]">
              팀의 점심과 행사를
              <br />더 간편하게 준비합니다
            </h2>
            <p className="mt-4 max-w-[46ch] text-base leading-relaxed text-ink-soft">
              단순 전화 문의보다 조건을 먼저 받아, 빠르게 메뉴와 견적을 제안하는
              구조로 설계했습니다.
            </p>
          </Reveal>

          <Reveal delay={0.05} className="mt-8 relative aspect-16/9 overflow-hidden rounded-[1.75rem] border border-line/60">
            <Image
              src="/img/office.jpg"
              alt="긴 테이블에 정돈된 단체 케이터링용 샐러드 박스와 도시락 세트"
              fill
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
            />
          </Reveal>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-widest text-stone">
                추천 대상
              </p>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {officeTargets.map((t) => (
                  <li
                    key={t}
                    className="rounded-full border border-line bg-paper px-3 py-1.5 text-[12.5px] font-medium text-ink-soft"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-widest text-stone">
                주문 유형
              </p>
              <ul className="mt-3 space-y-1.5">
                {officeOrderTypes.map((t) => (
                  <li
                    key={t}
                    className="flex items-center gap-2 text-[13.5px] text-ink-soft"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-leaf" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* right — form */}
        <QuoteForm />
      </div>
    </Section>
  );
}

function QuoteForm() {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    date: "",
    region: "",
    count: "",
    budget: "",
    type: "",
    plan: "정기",
    tax: "필요",
    note: "",
  });

  const set = (k: string, v: string) => setForm((p) => ({ ...p, [k]: v }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.date || !form.region || !form.count) {
      setError("희망 날짜, 배송지역, 인원은 필수 입력 항목입니다.");
      return;
    }
    setError("");
    setSent(true);
  };

  return (
    <div className="relative rounded-[2rem] border border-line bg-paper p-6 md:p-8">
      <div className="mb-6 flex items-center gap-2.5">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-leaf-soft text-leaf-deep">
          <Buildings size={20} />
        </span>
        <div>
          <h3 className="text-lg font-bold text-ink">견적 문의</h3>
          <p className="text-[12px] text-stone">조건을 남기면 메뉴와 견적을 제안드립니다</p>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {sent ? (
          <motion.div
            key="sent"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-leaf/40 bg-leaf-soft/50 py-14 text-center"
          >
            <CheckCircle size={44} weight="fill" className="text-leaf-deep" />
            <p className="mt-3 text-lg font-bold text-ink">문의가 접수되었습니다</p>
            <p className="mt-1 max-w-xs text-sm text-ink-soft">
              담당자가 입력하신 조건을 확인 후 제안 드립니다.
              <br />
              <span className="text-[12px] text-stone">
                ※ 데모 폼입니다. 실제 접수 연동은 [실제 정보 입력 필요]
              </span>
            </p>
            <button
              onClick={() => setSent(false)}
              className="mt-5 rounded-full border border-line px-5 py-2.5 text-sm font-medium text-ink-soft transition-colors hover:border-leaf-deep hover:text-leaf-deep"
            >
              새 문의 작성
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onSubmit={submit}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2"
          >
            <FormField label="희망 날짜" required>
              <input
                type="date"
                value={form.date}
                onChange={(e) => set("date", e.target.value)}
                className={inputCls}
              />
            </FormField>
            <FormField label="배송지역" required>
              <input
                type="text"
                placeholder="예: 서울 강남구"
                value={form.region}
                onChange={(e) => set("region", e.target.value)}
                className={inputCls}
              />
            </FormField>
            <FormField label="인원" required>
              <input
                type="number"
                min={1}
                placeholder="예: 25"
                value={form.count}
                onChange={(e) => set("count", e.target.value)}
                className={inputCls}
              />
            </FormField>
            <FormField label="1인 예산">
              <input
                type="text"
                placeholder="예: 12,000원"
                value={form.budget}
                onChange={(e) => set("budget", e.target.value)}
                className={inputCls}
              />
            </FormField>
            <FormField label="식사 유형" full>
              <input
                type="text"
                placeholder="예: 개별 포장 샐러드 + 음료"
                value={form.type}
                onChange={(e) => set("type", e.target.value)}
                className={inputCls}
              />
            </FormField>

            <FormField label="주문 방식">
              <SegmentedInput
                options={["정기", "일회성"]}
                value={form.plan}
                onChange={(v) => set("plan", v)}
              />
            </FormField>
            <FormField label="세금계산서">
              <SegmentedInput
                options={["필요", "불필요"]}
                value={form.tax}
                onChange={(v) => set("tax", v)}
              />
            </FormField>

            <FormField label="알레르기 · 특이사항" full>
              <textarea
                rows={3}
                placeholder="교차접촉 주의 재료, 배송 시간대 등"
                value={form.note}
                onChange={(e) => set("note", e.target.value)}
                className={`${inputCls} resize-none`}
              />
            </FormField>

            {error && (
              <p className="col-span-full text-[13px] font-medium text-clay">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="col-span-full inline-flex items-center justify-center gap-2 rounded-full bg-leaf-deep px-6 py-3.5 text-sm font-semibold text-white transition-transform active:scale-[0.98]"
            >
              견적 문의 보내기
              <ArrowRight size={15} weight="bold" />
            </button>
            <p className="col-span-full text-[11px] text-stone">
              제출 시 개인정보 수집·이용에 동의하게 됩니다. 수집 항목·보유기간
              안내는 [실제 정보 입력 필요].
            </p>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

const inputCls =
  "w-full rounded-xl border border-line bg-cream px-4 py-3 text-sm text-ink outline-none transition-colors placeholder:text-stone focus:border-leaf-deep";

function FormField({
  label,
  children,
  required,
  full,
}: {
  label: string;
  children: React.ReactNode;
  required?: boolean;
  full?: boolean;
}) {
  return (
    <label className={`flex flex-col gap-2 ${full ? "sm:col-span-2" : ""}`}>
      <span className="text-[13px] font-medium text-ink">
        {label}
        {required && <span className="ml-0.5 text-clay">*</span>}
      </span>
      {children}
    </label>
  );
}

function SegmentedInput({
  options,
  value,
  onChange,
}: {
  options: string[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="flex gap-1.5">
      {options.map((o) => (
        <button
          key={o}
          type="button"
          onClick={() => onChange(o)}
          className={`flex-1 rounded-xl border px-3 py-3 text-sm font-medium transition-all active:scale-[0.98] ${
            value === o
              ? "border-leaf-deep bg-leaf-soft text-leaf-deep"
              : "border-line bg-cream text-ink-soft hover:border-leaf/60"
          }`}
        >
          {o}
        </button>
      ))}
    </div>
  );
}
