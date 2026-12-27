import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

type SectionHeadingProps = {
  id: string;
  label: string;
  title: ReactNode;
  description?: string;
  aside?: ReactNode;
};

export function SectionHeading({ id, label, title, description, aside }: SectionHeadingProps) {
  const reduceMotion = useReducedMotion();

  return (
    <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.28em] text-mint">
          <motion.span
            aria-hidden
            initial={reduceMotion ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="h-px w-8 origin-left bg-accent/50"
          />
          {label}
        </p>
        <h2
          id={id}
          className="mt-4 font-display text-3xl font-semibold leading-[1.15] tracking-tight text-ink sm:text-4xl"
        >
          {title}
        </h2>
        {description ? <p className="mt-4 text-base leading-relaxed text-muted">{description}</p> : null}
      </div>
      {aside ? <div className="shrink-0">{aside}</div> : null}
    </Reveal>
  );
}
