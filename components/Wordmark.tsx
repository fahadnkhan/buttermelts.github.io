export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="h-[0.8em] w-[0.8em] shrink-0"
      >
        <path
          d="M3 4h18v8h-3.2v4.2a2 2 0 0 1-4 0V12h-2.6v7.4a2 2 0 0 1-4 0V12H3z"
          fill="var(--butter)"
        />
      </svg>
      <span className="font-display tracking-[-0.04em]">Buttermelts</span>
    </span>
  );
}
