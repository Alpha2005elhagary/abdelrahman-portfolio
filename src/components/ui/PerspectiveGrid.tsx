export function PerspectiveGrid({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-x-0 overflow-hidden ${className}`}>
      <div className="grid-floor absolute inset-x-[-45%] bottom-[-60%] h-[160%] origin-bottom" />
      <div className="absolute inset-0 bg-gradient-to-t from-base via-transparent to-transparent" />
    </div>
  );
}
