"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ForkKnife, Buildings } from "@phosphor-icons/react";

export function MobileCTA() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 640);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 28 }}
          className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-cream/90 px-4 py-3 backdrop-blur-xl lg:hidden"
          style={{ paddingBottom: "calc(0.75rem + env(safe-area-inset-bottom))" }}
        >
          <div className="flex gap-2.5">
            <a
              href="#diagnosis"
              className="flex flex-[1.4] items-center justify-center gap-1.5 rounded-full bg-leaf-deep py-3.5 text-sm font-semibold text-white active:scale-[0.98]"
            >
              <ForkKnife size={16} weight="fill" />내 식사 플랜 찾기
            </a>
            <a
              href="#office"
              className="flex flex-1 items-center justify-center gap-1.5 rounded-full border border-line bg-paper py-3.5 text-sm font-semibold text-ink active:scale-[0.98]"
            >
              <Buildings size={16} />
              오피스
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
