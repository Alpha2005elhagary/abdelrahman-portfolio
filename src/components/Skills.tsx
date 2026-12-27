import { BrainCircuit, Code2, Server, Smartphone, TerminalSquare, Workflow } from "lucide-react";
import { type SkillIcon } from "../data/content";
import { useContent } from "../data/content";
import { useLang } from "../i18n/LanguageContext";
import { t } from "../i18n/translations";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";

const icons: Record<SkillIcon, typeof Code2> = {
  code: Code2,
  server: Server,
  brain: BrainCircuit,
  workflow: Workflow,
  device: Smartphone,
  terminal: TerminalSquare,
};

export function Skills() {
  const { skillGroups } = useContent();
  const { lang } = useLang();
  return (
    <section id="skills" aria-labelledby="skills-title" className="section border-y border-white/[0.05] bg-surface/20">
      <div className="shell">
        <SectionHeading
          id="skills-title"
          label="02 — Skills"
          title={t("technicalToolbox", lang)}
          description={t("technicalToolboxDesc", lang)}
          aside={
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted/70">
              {skillGroups.length} {t("disciplines", lang)} · {skillGroups.reduce((total, group) => total + group.items.length, 0)} {t("technologies", lang)}
            </p>
          }
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, index) => {
            const Icon = icons[group.icon];
            return (
              <Reveal key={group.title} as="article" delay={index * 0.04}>
                <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.07] bg-surface/50 p-5 transition-all duration-300 ease-smooth hover:-translate-y-1 hover:border-accent/30 hover:bg-surface/80">
                  <div
                    className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    aria-hidden
                  />
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-mint transition-colors duration-300 group-hover:border-accent/40 group-hover:bg-accent/10 group-hover:text-mint">
                      <Icon className="h-4 w-4" aria-hidden />
                    </span>
                    <h3 className="font-display text-[15px] font-medium tracking-tight text-ink">{group.title}</h3>
                  </div>
                  <p className="mt-3 text-[12.5px] leading-relaxed text-muted/90">{group.description}</p>
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <li key={item} className="chip group-hover:border-white/[0.12]">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
