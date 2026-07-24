"use client";

import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { useRef, type ReactNode } from "react";

/**
 * 커서를 향해 살짝 끌리는 마그네틱 버튼.
 * useState를 쓰지 않고 MotionValue로만 처리해 리렌더 없이 60fps를 유지합니다.
 */
export function MagneticButton({
  children,
  href,
  onClick,
  variant = "solid",
  className = "",
  type = "button",
}: {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "solid" | "outline" | "ghost";
  className?: string;
  type?: "button" | "submit";
}) {
  const ref = useRef<HTMLElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 15 });
  const sy = useSpring(y, { stiffness: 200, damping: 15 });
  const tx = useTransform(sx, (v) => v * 0.35);
  const ty = useTransform(sy, (v) => v * 0.35);

  const handleMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    x.set(e.clientX - (r.left + r.width / 2));
    y.set(e.clientY - (r.top + r.height / 2));
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  const styles: Record<string, string> = {
    solid:
      "bg-leaf-deep text-white hover:bg-leaf shadow-[0_10px_30px_-12px_rgba(47,78,48,0.6)]",
    outline:
      "border border-ink/20 text-ink hover:border-leaf-deep hover:text-leaf-deep bg-transparent",
    ghost: "text-ink-soft hover:text-leaf-deep bg-transparent",
  };

  const cls = `group relative inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors duration-300 active:scale-[0.97] ${styles[variant]} ${className}`;

  const inner = (
    <motion.span
      style={{ x: tx, y: ty }}
      className="inline-flex items-center gap-2"
    >
      {children}
    </motion.span>
  );

  if (href) {
    return (
      <motion.a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        onMouseMove={handleMove}
        onMouseLeave={reset}
        className={cls}
      >
        {inner}
      </motion.a>
    );
  }
  return (
    <motion.button
      ref={ref as React.RefObject<HTMLButtonElement>}
      type={type}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      className={cls}
    >
      {inner}
    </motion.button>
  );
}
