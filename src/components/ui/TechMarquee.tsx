import { marqueeItems } from "../../data/content";

export function TechMarquee() {
  return (
    <div
      aria-hidden
      className="marquee-mask relative overflow-hidden border-y border-white/[0.06] bg-surface/20 py-4"
    >
      <div className="marquee-track flex w-max">
        {[0, 1].map((duplicate) => (
          <ul key={duplicate} className="flex shrink-0 items-center gap-10 pr-10">
            {marqueeItems.map((item) => (
              <li
                key={item}
                className="flex items-center gap-10 whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.3em] text-muted/70"
              >
                <span className="transition-colors duration-300 hover:text-mint">{item}</span>
                <span className="h-1 w-1 shrink-0 rounded-full bg-accent/70" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
