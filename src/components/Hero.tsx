import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Github, Linkedin, MapPin, Sparkles } from "lucide-react";
import { useContent } from "../data/content";
import { useLang } from "../i18n/LanguageContext";
import { t } from "../i18n/translations";
import { Avatar } from "./ui/Avatar";
import { PerspectiveGrid } from "./ui/PerspectiveGrid";
import { TiltCard } from "./ui/TiltCard";

export function Hero() {
  const reduceMotion = useReducedMotion();
  const { profile } = useContent();
  const { lang } = useLang();
  const socials = [
    { label: "GitHub", href: profile.github, Icon: Github },
    { label: "LinkedIn", href: profile.linkedin, Icon: Linkedin },
  ];

  return (
    <section id="home" aria-labelledby="hero-title" className="relative flex min-h-[100svh] items-center overflow-hidden pt-28 pb-20">
      <PerspectiveGrid className="bottom-0 h-[320px] opacity-70" />
      <div className="shell relative grid w-full grid-cols-1 items-center gap-14 lg:grid-cols-[1.06fr_0.94fr] lg:gap-12">
        <div className="min-w-0">
          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border border-accent/25 bg-accent/[0.07] py-1.5 pl-2 pr-3.5 font-mono text-[10px] uppercase tracking-[0.14em] text-mint sm:text-[11px] sm:tracking-[0.16em]"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-70" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
            </span>
            {t("openToFreelance", lang)}
          </motion.p>

          <motion.h1
            id="hero-title"
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 break-words font-display text-[clamp(1.8rem,11.4vw_-_6.5px,2.65rem)] font-semibold leading-[0.98] tracking-[-0.03em] text-ink sm:text-6xl lg:text-[4.15rem]"
          >
            Abdelrahman
            <br />
            Mohamed{" "}
            <span className="bg-gradient-to-br from-mint via-[#4E9BE8] to-accent bg-clip-text text-transparent">Attia</span>
          </motion.h1>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[13px] tracking-tight text-muted sm:text-sm">
              <span className="text-mint">{t("softwareEngineer", lang)}</span>
              <span aria-hidden className="hidden h-3 w-px bg-white/15 sm:block" />
              <span>{t("aiAutomationEngineer", lang)}</span>
              <span aria-hidden className="hidden h-3 w-px bg-white/15 sm:block" />
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5" aria-hidden /> {profile.location}
              </span>
            </p>

            <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-muted sm:text-base">
              {lang === "ar"
                ? "أبني أنظمة خلفية، ووكلاء ذكاء اصطناعي، وسير عمل أتمتة تحوّل العمليات الفوضوية إلى برمجيات موثوقة — مساعدون RAG، وخطوط أنابيب مستندات، وروبوتات Telegram، والواجهات خلفها."
                : "I build backend systems, AI agents and automation workflows that turn messy operational processes into reliable software — grounded RAG assistants, document pipelines, Telegram bots and the APIs behind them."}
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href="#projects" className="btn-primary group">
                {t("viewProjects", lang)}
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden />
              </a>
              <a href="#contact" className="btn-ghost">{t("contactMe", lang)}</a>
            </div>

            <div className="mt-9 flex items-center gap-3">
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.02] px-3.5 py-2 text-xs text-muted transition-colors duration-200 hover:border-accent/40 hover:text-ink"
                >
                  <Icon className="h-4 w-4" aria-hidden />
                  {label}
                  <ArrowUpRight className="h-3.5 w-3.5 text-muted/50 transition-colors group-hover:text-mint" aria-hidden />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-md lg:max-w-none"
        >
          <motion.div
            aria-hidden
            animate={reduceMotion ? undefined : { opacity: [0.55, 1, 0.55], scale: [1, 1.03, 1] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -inset-8 rounded-[3rem] bg-gradient-to-tr from-accent/15 via-transparent to-mint/10 blur-3xl"
          />
          <TiltCard max={6} glare={false}>
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-surface/80 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)] backdrop-blur">
            <div className="flex items-center gap-2 border-b border-white/[0.07] px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]/60" aria-hidden />
              <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]/60" aria-hidden />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]/60" aria-hidden />
              <span className="ml-2 font-mono text-[11px] text-muted">engineer.profile.ts</span>
              <span className="ml-auto inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-mint/80">
                <motion.span
                  aria-hidden
                  animate={reduceMotion ? undefined : { opacity: [1, 0.25, 1] }}
                  transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                  className="h-1 w-1 rounded-full bg-accent"
                />
                active
              </span>
            </div>

            <div className="flex items-center gap-3 border-b border-white/[0.07] px-4 py-3.5 sm:px-5">
              <Avatar className="h-12 w-12 text-sm" ring={false} />
              <div className="min-w-0">
                <p className="truncate text-[13px] font-medium text-ink">Abdelrahman Mohamed Attia</p>
                <p className="truncate font-mono text-[10.5px] text-muted">
                  {t("softwareEngineer", lang)} · {t("aiAutomationEngineer", lang)}
                </p>
              </div>
              <span className="ml-auto hidden shrink-0 items-center gap-1.5 rounded-full border border-mint/30 bg-accent/15 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-mint sm:inline-flex">
                {t("openToWork", lang)}
              </span>
            </div>

            <pre className="overflow-x-auto p-5 font-mono text-[12px] leading-[1.95] text-muted sm:text-[12.5px]">
              <code>
                <span className="text-[#6b7c93]">{"// build → ship → automate"}</span>
                {"\n"}
                <span className="text-[#B07CFF]">const</span> <span className="text-ink">engineer</span> = {"{"}
                {"\n"}  name: <span className="text-mint">"Abdelrahman M. Attia"</span>,
                {"\n"}  role: <span className="text-mint">"Software Engineer"</span>,
                {"\n"}  focus: [
                {"\n"}    <span className="text-mint">"AI Agents"</span>, <span className="text-mint">"RAG"</span>,
                {"\n"}    <span className="text-mint">"Automation"</span>, <span className="text-mint">"Backend"</span>
                {"\n"}  ],
                {"\n"}  stack: <span className="text-mint">"ASP.NET Core · Python"</span>,
                {"\n"}  building: <span className="text-mint">"Graduation Project"</span>,
                {"\n"}  studying: <span className="text-mint">"Computer &amp; AI"</span>,
                {"\n"}  status: <span className="text-mint">"available"</span>
                {"\n"}
                {"}"};
              </code>
            </pre>

            <div className="grid grid-cols-2 divide-x divide-white/[0.07] border-t border-white/[0.07] text-center">
              <div className="px-3 py-3.5">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted/70">{t("graduating", lang)}</p>
                <p className="mt-1 font-display text-sm text-ink">2027</p>
              </div>
              <div className="px-3 py-3.5">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted/70">{t("basedIn", lang)}</p>
                <p className="mt-1 font-display text-sm text-ink">Egypt</p>
              </div>
            </div>
          </div>
          </TiltCard>

          <motion.div
            animate={reduceMotion ? undefined : { y: [0, -8, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-6 left-2 flex items-center gap-2.5 rounded-xl border border-white/10 bg-[#0D1727]/95 px-3.5 py-2.5 shadow-xl backdrop-blur sm:-left-6"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent/12 text-mint">
              <Sparkles className="h-3.5 w-3.5" aria-hidden />
            </span>
            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted/70">{t("currentFocus", lang)}</p>
              <p className="text-[12px] font-medium text-ink">{t("currentFocusValue", lang)}</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
