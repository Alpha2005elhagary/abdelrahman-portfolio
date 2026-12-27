import { ArrowUpRight, Briefcase, Globe, Layers, Linkedin, Sparkles, Store, Workflow } from "lucide-react";
import { type FreelanceIcon } from "../data/content";
import { useContent } from "../data/content";
import { useLang } from "../i18n/LanguageContext";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";
import { TiltCard } from "./ui/TiltCard";

const icons: Record<FreelanceIcon, typeof Globe> = {
  store: Store,
  sparkles: Sparkles,
  workflow: Workflow,
  layers: Layers,
  briefcase: Briefcase,
  globe: Globe,
  linkedin: Linkedin,
};

export function Freelance() {
  const { lang } = useLang();
  const { freelancePlatforms, freelanceServices, profile } = useContent();
  return (
    <section
      id="freelance"
      aria-labelledby="freelance-title"
      className="section border-y border-white/[0.05] bg-surface/20"
    >
      <div className="shell">
        <SectionHeading
          id="freelance-title"
          label="06 — Freelance"
          title={
            <>
              {lang === "ar" ? "وظّفني على المنصة" : "Hire me on the platform"}
              <br className="hidden sm:block" /> {lang === "ar" ? "التي تستخدمها بالفعل." : "you already use."}
            </>
          }
          description={lang === "ar" ? "ثمانية أماكن للتواصل معي وبدء مشروع — أسواق باللغتين الإنجليزية والعربية، إضافة إلى صفحة خدمة على LinkedIn." : "Eight places to reach me and start a project — marketplaces in English and Arabic, plus a service page on LinkedIn."}
          aside={
            <div className="flex flex-wrap items-center gap-2">
              <span className="chip !text-mint/90">{freelancePlatforms.length} {lang === "ar" ? "منصات" : "platforms"}</span>
              <span className="chip">{freelanceServices.length} {lang === "ar" ? "خدمات" : "services"}</span>
            </div>
          }
        />

        <div className="mt-12 grid gap-4 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <TiltCard max={5} className="h-full">
            <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-accent/25 bg-gradient-to-br from-accent/[0.14] via-surface/60 to-base p-6">
              <div
                className="pointer-events-none absolute -left-16 -top-24 h-56 w-56 rounded-full bg-accent/15 blur-3xl"
                aria-hidden
              />
              <div className="relative">
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-mint">{lang === "ar" ? "متاح للعمل" : "Open for work"}</p>
                <h3 className="mt-3 font-display text-2xl font-medium leading-snug text-ink">
{lang === "ar" ? "هل لديك مشروع، أو عملية تستحق الأتمتة؟" : "Have a project, or a process worth automating?"}
                </h3>
                <p className="mt-3 text-[13px] leading-relaxed text-muted">
{lang === "ar" ? "أقوم بأعمال freelance عبر وكلاء AI، وسير عمل n8n، وPython وهندسة الواجهة الخلفية، وتطبيقات الجوال، والتكاملات. صف العملية والأدوات المستخدمة — سأحوّلها إلى شيء يعمل دونك." : "I take on freelance work across AI agents, n8n workflows, Python and backend development, mobile apps and integrations. Describe the process and the tools already in use — I'll turn it into something that runs without you."}
                </p>
                <ul className="mt-6 flex flex-wrap gap-1.5">
                  {freelanceServices.map((service) => (
                    <li
                      key={service}
                      className="chip hover:border-accent/40 hover:text-mint"
                    >
                      {service}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="relative mt-7 flex flex-wrap items-center gap-2 border-t border-white/[0.08] pt-5">
                <a href="#contact" className="btn-primary px-4 py-2.5 text-[13px]">
{lang === "ar" ? "ابدأ مشروعاً" : "Start a project"}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="btn-ghost px-4 py-2.5 text-[13px]"
                >
                  <Linkedin className="h-3.5 w-3.5" aria-hidden />
{lang === "ar" ? "راسلني" : "Message me"}
                </a>
              </div>
            </div>
            </TiltCard>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {freelancePlatforms.map((platform, index) => {
              const Icon = icons[platform.icon];
              return (
                <Reveal
                  key={platform.id}
                  as="article"
                  delay={index * 0.04}
                  className={platform.featured ? "sm:col-span-2" : undefined}
                >
                  <TiltCard max={7} className="h-full">
                  <a
                    href={platform.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border p-5 transition-all duration-300 ease-smooth hover:-translate-y-1 ${
                      platform.featured
                        ? "border-accent/25 bg-gradient-to-r from-accent/[0.09] via-surface/50 to-transparent hover:border-accent/45"
                        : "border-white/[0.07] bg-base/50 hover:border-accent/30 hover:bg-surface/70"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-mint transition-colors duration-300 group-hover:border-accent/40 group-hover:bg-accent/10 group-hover:text-mint">
                        <Icon className="h-[18px] w-[18px]" aria-hidden />
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 text-muted/50 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-mint"
                        aria-hidden
                      />
                    </div>

                    <h3 className="mt-5 font-display text-[15px] font-medium tracking-tight text-ink">
                      {platform.name}
                    </h3>
                    <p className="mt-1 break-words font-mono text-[11px] text-mint/80">{platform.handle}</p>
                    <p className="mt-2 text-[12.5px] leading-relaxed text-muted">{platform.description}</p>

                    <span className="mt-auto flex items-center justify-between gap-3 border-t border-white/[0.06] pt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-muted/60 transition-colors duration-300 group-hover:text-mint">
{lang === "ar" ? "زيارة الملف" : "Visit profile"}
                      <span aria-hidden>{String(index + 1).padStart(2, "0")}</span>
                    </span>
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                  </TiltCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
