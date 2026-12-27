import { ArrowUpRight, Award, BrainCircuit, Briefcase, GraduationCap, Layers, Trophy, Workflow } from "lucide-react";
import { type ActivityIcon } from "../data/content";
import { useContent } from "../data/content";
import { useLang } from "../i18n/LanguageContext";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";

const icons: Record<ActivityIcon, typeof GraduationCap> = {
  graduation: GraduationCap,
  trophy: Trophy,
  layers: Layers,
  workflow: Workflow,
  briefcase: Briefcase,
  brain: BrainCircuit,
};

export function Experience() {
  const { lang } = useLang();
  const { activities, certifications } = useContent();
  return (
    <section id="experience" aria-labelledby="experience-title" className="section">
      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <SectionHeading
              id="experience-title"
              label="07 — Experience"
              title={
                <>
                  {lang === "ar" ? "الخبرة، التعليم" : "Experience, education"}
                  <br className="hidden sm:block" /> {lang === "ar" ? "والشهادات." : "and certifications."}
                </>
              }
              description={lang === "ar" ? "تدريبات وخبرات في الذكاء الاصطناعي والبرمجيات، وأساس أكاديمي في علوم الحاسوب، والشهادات المكتسبة." : "Internships and training in AI and software, an academic foundation in computer science, and the credentials earned along the way."}
            />
            <Reveal delay={0.08} className="mt-8">
              <div className="panel p-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted/70">Currently</p>
                <p className="mt-2 text-sm leading-relaxed text-ink">
                  Fourth-year Computer &amp; Artificial Intelligence student, building AI-powered applications and
                  automation workflows alongside freelance software work.
                </p>
              </div>
            </Reveal>
          </div>

          <ol className="relative space-y-3 border-l border-white/[0.08] pl-6 sm:pl-8">
            {activities.map((activity, index) => {
              const Icon = icons[activity.icon];
              return (
                <Reveal as="li" key={activity.title} delay={index * 0.05} className="relative">
                  <span
                    className="absolute -left-[38px] top-5 flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-base text-mint sm:-left-[46px]"
                    aria-hidden
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  <div className="rounded-2xl border border-white/[0.07] bg-surface/40 p-5 transition-colors duration-300 hover:border-accent/25 hover:bg-surface/70">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                      <h3 className="font-display text-[15px] font-medium tracking-tight text-ink">{activity.title}</h3>
                      <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted/50">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <p className="mt-1 font-mono text-[11px] text-mint/80">{activity.meta}</p>
                    <p className="mt-2.5 text-[13px] leading-relaxed text-muted">{activity.description}</p>
                    {activity.points ? (
                      <ul className="mt-3 flex flex-wrap gap-1.5">
                        {activity.points.map((point) => (
                          <li key={point} className="chip text-[10.5px]">
                            {point}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                </Reveal>
              );
            })}
          </ol>
        </div>

        <div className="mt-14">
          <div className="flex flex-wrap items-baseline justify-between gap-3 border-t border-white/[0.07] pt-8">
                              <h3 className="font-mono text-[11px] uppercase tracking-[0.22em] text-mint">{lang === "ar" ? "الشهادات" : "Certifications"}</h3>
            <p className="font-mono text-[11px] text-muted/50">{certifications.length} {lang === "ar" ? "شهادة" : "credentials"}</p>
          </div>

          <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {certifications.map((certification, index) => (
              <Reveal as="li" key={certification.title} delay={Math.min(index, 6) * 0.03}>
                <div className="flex h-full items-start gap-3 rounded-xl border border-white/[0.07] bg-surface/40 p-4 transition-colors duration-300 hover:border-accent/25 hover:bg-surface/70">
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-white/[0.08] bg-white/[0.03] text-mint">
                    <Award className="h-3.5 w-3.5" aria-hidden />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[12.5px] leading-snug text-ink">{certification.title}</p>
                    <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.1em] text-muted/70">
                      {certification.issuer} · {certification.year}
                    </p>
                  </div>
                  {certification.href ? (
                    <a
                      href={certification.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={`Verify ${certification.title} credential (opens in a new tab)`}
                      className="ml-auto flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-white/10 text-muted transition-colors hover:border-accent/40 hover:text-mint"
                    >
                      <ArrowUpRight className="h-3 w-3" aria-hidden />
                    </a>
                  ) : null}
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
