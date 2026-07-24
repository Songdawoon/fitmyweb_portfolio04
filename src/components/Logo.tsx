export function LeafMark({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M27 5C15 5 6 11 6 21c0 2.6.8 4.7 2 6.3C10.5 20 15.5 15.6 22 13.4c-5.2 3-9 7.4-11 13.6 2 .9 4.3 1 6.6.5C26 25.7 30 17.5 27 5Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <LeafMark className="w-6 h-6 text-leaf-deep" />
      <span className="flex flex-col leading-none">
        <span className="text-[15px] font-bold tracking-tight text-ink">
          밀리프 키친
        </span>
        <span className="font-display text-[9px] font-medium tracking-[0.28em] text-stone uppercase">
          Mealleaf
        </span>
      </span>
    </span>
  );
}
