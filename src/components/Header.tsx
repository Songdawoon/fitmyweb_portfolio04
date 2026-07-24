"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { List, X, ArrowUpRight } from "@phosphor-icons/react";
import { nav } from "@/lib/data";
import { Wordmark } from "./Logo";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`transition-all duration-500 ${
          scrolled
            ? "bg-cream/80 backdrop-blur-xl border-b border-line/70 shadow-[inset_0_-1px_0_rgba(255,255,255,0.4)]"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-5 py-3.5 md:px-8">
          <a href="#top" aria-label="밀리프 키친 홈">
            <Wordmark />
          </a>

          <nav className="hidden items-center gap-7 lg:flex">
            {nav.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className="group relative text-[13.5px] font-medium text-ink-soft transition-colors hover:text-ink"
              >
                {n.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-leaf-deep transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#diagnosis"
              className="hidden rounded-full bg-leaf-deep px-5 py-2.5 text-[13px] font-semibold text-white transition-all hover:bg-leaf active:scale-[0.97] md:inline-flex md:items-center md:gap-1.5"
            >
              내 식사 플랜 찾기
              <ArrowUpRight size={15} weight="bold" />
            </a>
            <button
              onClick={() => setOpen(true)}
              className="grid h-10 w-10 place-items-center rounded-full border border-line text-ink lg:hidden"
              aria-label="메뉴 열기"
            >
              <List size={20} />
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-ink/40 backdrop-blur-sm lg:hidden"
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 260, damping: 30 }}
              className="absolute right-0 top-0 flex h-full w-[80%] max-w-sm flex-col bg-paper p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between">
                <Wordmark />
                <button
                  onClick={() => setOpen(false)}
                  className="grid h-10 w-10 place-items-center rounded-full border border-line"
                  aria-label="메뉴 닫기"
                >
                  <X size={20} />
                </button>
              </div>
              <nav className="mt-10 flex flex-col gap-1">
                {nav.map((n, i) => (
                  <motion.a
                    key={n.href}
                    href={n.href}
                    onClick={() => setOpen(false)}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * i + 0.1 }}
                    className="flex items-center justify-between border-b border-line/70 py-4 text-lg font-semibold text-ink"
                  >
                    {n.label}
                    <ArrowUpRight size={18} className="text-stone" />
                  </motion.a>
                ))}
              </nav>
              <a
                href="#diagnosis"
                onClick={() => setOpen(false)}
                className="mt-auto rounded-full bg-leaf-deep px-6 py-4 text-center font-semibold text-white"
              >
                내 식사 플랜 찾기
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
