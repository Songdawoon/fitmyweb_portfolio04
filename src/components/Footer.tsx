import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { inquiryCategories, nav } from "@/lib/data";
import { LeafMark } from "./Logo";
import { Reveal } from "./motion/Reveal";

export function Footer() {
  return (
    <footer className="mt-8">
      {/* CTA band */}
      <div className="px-5 md:px-8">
        <Reveal className="mx-auto max-w-[1400px]">
          <div className="relative overflow-hidden rounded-[2.5rem] bg-leaf-deep px-7 py-14 text-white md:px-16 md:py-20">
            <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-leaf/30 blur-3xl" />
            <div className="relative">
              <p className="font-display text-[12px] font-semibold uppercase tracking-[0.25em] text-leaf/90">
                Start your routine
              </p>
              <h2 className="mt-4 max-w-2xl text-3xl font-bold leading-tight tracking-tight md:text-5xl">
                오늘 한 끼가 아니라,
                <br />
                이어지는 루틴을 시작하세요.
              </h2>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#diagnosis"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-leaf-deep transition-transform hover:scale-[1.03] active:scale-95"
                >
                  내 식사 플랜 찾기
                  <ArrowRight size={16} weight="bold" />
                </a>
                <a
                  href="#office"
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                >
                  오피스 주문 문의
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      {/* footer body */}
      <div className="mx-auto mt-16 max-w-[1400px] px-5 pb-28 md:px-8 md:pb-12">
        <div className="grid grid-cols-2 gap-8 border-t border-line pt-12 md:grid-cols-4 lg:grid-cols-5">
          <div className="col-span-2 lg:col-span-2">
            <div className="flex items-center gap-2">
              <LeafMark className="h-7 w-7 text-leaf-deep" />
              <span className="text-[15px] font-bold text-ink">밀리프 키친</span>
            </div>
            <p className="mt-4 max-w-xs text-[13.5px] leading-relaxed text-ink-soft">
              신선한 채소와 다양한 단백질 식재료로 샐러드·샌드위치·밸런스 도시락을
              정기배송하는 데일리 밀 브랜드.
            </p>
            <p className="mt-4 text-[12px] text-stone">
              마이핏웹 포트폴리오용 가상 브랜드입니다.
            </p>
          </div>

          <div>
            <p className="text-[12px] font-semibold uppercase tracking-widest text-stone">
              바로가기
            </p>
            <ul className="mt-4 space-y-2.5">
              {nav.map((n) => (
                <li key={n.href}>
                  <a
                    href={n.href}
                    className="text-[13.5px] text-ink-soft transition-colors hover:text-leaf-deep"
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[12px] font-semibold uppercase tracking-widest text-stone">
              문의 구분
            </p>
            <ul className="mt-4 space-y-2.5">
              {inquiryCategories.map((c) => (
                <li
                  key={c}
                  className="text-[13.5px] text-ink-soft"
                >
                  {c}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[12px] font-semibold uppercase tracking-widest text-stone">
              운영 정보
            </p>
            <ul className="mt-4 space-y-2.5 text-[13.5px] text-ink-soft">
              <li>고객센터 [실제 정보 입력 필요]</li>
              <li>운영시간 [실제 정보 입력 필요]</li>
              <li>주소 [실제 정보 입력 필요]</li>
              <li>사업자 정보 [실제 정보 입력 필요]</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 text-[12px] text-stone md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} 밀리프 키친 (Mealleaf Kitchen). Portfolio demo.</p>
          <div className="flex gap-5">
            <span>이용약관 [입력 필요]</span>
            <span>개인정보처리방침 [입력 필요]</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
