import { Building2, CalendarClock, GraduationCap, MapPin, Target, Trophy } from "lucide-react";
import { useContent } from "../data/content";
import { useLang } from "../i18n/LanguageContext";
import { t } from "../i18n/translations";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";
import { TiltCard } from "./ui/TiltCard";
import { Avatar } from "./ui/Avatar";

export function About() {
  const { profile, coverImage, achievement } = useContent();
  const { lang } = useLang();
  const facts = [
    { icon: GraduationCap, label: lang === "ar" ? "التعليم" : "Education", value: profile.education },
    { icon: Building2, label: lang === "ar" ? "الجامعة" : "University", value: profile.university },
    { icon: CalendarClock, label: lang === "ar" ? "التخرج" : "Graduation", value: profile.graduation },
    { icon: MapPin, label: lang === "ar" ? "الموقع" : "Location", value: profile.location },
  ];
  return (
    <section id="about" aria-labelledby="about-title" className="section">
      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div>
            <SectionHeading
              id="about-title"
              label="01 — About"
              title={
                <>
                  {t("engineerByPractice", lang)}
                  <br className="hidden sm:block" /> {t("problemSolver", lang)}
                </>
              }
            />

            <Reveal delay={0.05} className="mt-7 space-y-5 text-[15px] leading-relaxed text-muted sm:text-base">
              <p>{profile.summary}</p>
              {profile.summaryLong.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </Reveal>

            <Reveal delay={0.1} className="mt-8">
              <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-muted/70">
                <Target className="h-3.5 w-3.5 text-mint" aria-hidden />
                {t("primaryInterests", lang)}
              </p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {profile.focus.map((item) => (
                  <li key={item} className="chip border-accent/20 bg-accent/[0.06] text-mint">
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal delay={0.12} className="lg:pt-16">
            <TiltCard max={5}>
            <div className="panel relative overflow-hidden p-6 sm:p-7">
              <div className="relative -mx-6 -mt-6 sm:-mx-7 sm:-mt-7">
                <div className="relative h-28 overflow-hidden border-b border-white/[0.06] sm:h-32">
                  <img
                    src={coverImage.src}
                    alt={coverImage.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-surface via-surface/30 to-transparent"
                    aria-hidden
                  />
                </div>
                <div className="absolute -bottom-9 left-6 rounded-full border-4 border-surface bg-surface sm:left-7 rtl:right-6 rtl:left-auto rtl:sm:right-7 rtl:sm:left-auto">
                  <Avatar className="h-20 w-20 text-xl" ring={false} />
                </div>
              </div>
              <div className="mt-10 flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-mono text-[11px] uppercase tracking-[0.22em] text-mint">{t("profile", lang)}</h3>
                  <p className="mt-1 text-[13px] font-medium text-ink">Abdelrahman Mohamed Attia</p>
                </div>
                <span className="mt-0.5 shrink-0 rounded-full border border-mint/30 bg-accent/15 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-mint">
                  {t("openToWork", lang)}
                </span>
              </div>
              <dl className="mt-5 space-y-5">
                {facts.map((fact) => (
                  <div key={fact.label} className="flex gap-3.5">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/[0.07] bg-white/[0.03] text-mint">
                      <fact.icon className="h-3.5 w-3.5" aria-hidden />
                    </span>
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted/70">{fact.label}</dt>
                      <dd className="mt-1 text-sm leading-snug text-ink">{fact.value}</dd>
                    </div>
                  </div>
                ))}
              </dl>

              <div className="mt-7 rounded-xl border border-white/[0.07] bg-base/60 p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted/70">{t("howIWork", lang)}</p>
                <p className="mt-2 text-[13px] leading-relaxed text-muted">
                  {t("howIWorkBody", lang)}
                </p>
              </div>
            </div>
            </TiltCard>
          </Reveal>
        </div>

        <Reveal delay={0.14} className="mt-12">
          <TiltCard max={4}>
            <div className="panel grid overflow-hidden sm:grid-cols-[minmax(0,230px)_1fr] lg:grid-cols-[minmax(0,260px)_1fr]">
              <div className="relative aspect-[4/5] max-h-[340px] w-full overflow-hidden sm:aspect-auto sm:max-h-none sm:h-full sm:min-h-[290px]">
                <img
                  src={achievement.image.src}
                  alt={achievement.image.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-[50%_32%]"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-surface/90 via-transparent to-transparent sm:bg-gradient-to-r sm:from-transparent sm:to-surface/80"
                  aria-hidden
                />
              </div>

              <div className="flex flex-col justify-center gap-4 p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-mint/30 bg-accent/15 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-mint">
                    <Trophy className="h-3 w-3" aria-hidden />
                    {achievement.badge}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted/70">
                    {achievement.meta}
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-xl font-medium text-ink sm:text-2xl">{achievement.title}</h3>
                  <p className="mt-2 font-display text-lg text-mint">{achievement.prize}</p>
                </div>

                <ul className="space-y-2 border-t border-white/[0.07] pt-4">
                  {achievement.details.map((detail) => (
                    <li key={detail} className="flex items-start gap-2.5 text-[13px] leading-relaxed text-muted">
                      <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-mint/70" aria-hidden />
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </TiltCard>
        </Reveal>
      </div>
    </section>
  );
}
