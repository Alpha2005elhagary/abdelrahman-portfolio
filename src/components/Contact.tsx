import { ArrowUpRight, Github, Linkedin, Mail, MessageCircle, Phone } from "lucide-react";
import { useContent } from "../data/content";
import { useLang } from "../i18n/LanguageContext";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";

const icons = {
  email: Mail,
  phone: Phone,
  github: Github,
  linkedin: Linkedin,
};

export function Contact() {
  const { lang } = useLang();
  const { contactChannels, profile } = useContent();
  return (
    <section id="contact" aria-labelledby="contact-title" className="section">
      <div className="shell">
        <SectionHeading
          id="contact-title"
          label="08 — Contact"
          title={
            <>
              {lang === "ar" ? "لنبني شيئاً" : "Let's build something"}
              <br className="hidden sm:block" /> {lang === "ar" ? "معاً." : "dependable together."}
            </>
          }
          description={lang === "ar" ? "متاح لمشاريع freelance، والتعاون التقني، والمحادثات حول أنظمة AI، وهندسة الواجهة الخلفية، والأتمتة." : "Open to freelance projects, technical collaboration and conversations about AI systems, backend architecture and automation."}
        />

        <div className="mt-11 grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="grid gap-4 sm:grid-cols-2">
            {contactChannels.map((channel, index) => {
              const Icon = icons[channel.id];
              const isExternal = channel.href.startsWith("http");
              return (
                <Reveal key={channel.id} delay={index * 0.05}>
                  <a
                    href={channel.href}
                    {...(isExternal ? { target: "_blank", rel: "noreferrer noopener" } : {})}
                    className="group flex h-full flex-col justify-between rounded-2xl border border-white/[0.07] bg-surface/50 p-5 transition-all duration-300 ease-smooth hover:-translate-y-1 hover:border-accent/30 hover:bg-surface/80"
                  >
                    <div className="flex items-start justify-between">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-mint transition-colors duration-300 group-hover:border-accent/40 group-hover:text-mint">
                        <Icon className="h-4 w-4" aria-hidden />
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 text-muted/50 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-mint"
                        aria-hidden
                      />
                    </div>
                    <div className="mt-9">
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted/70">{channel.label}</p>
                      <p className="mt-1 break-words font-display text-[14px] font-medium text-ink">{channel.value}</p>
                      <p className="mt-1.5 text-[12px] leading-relaxed text-muted">{channel.description}</p>
                    </div>
                    {isExternal ? <span className="sr-only">(opens in a new tab)</span> : null}
                  </a>
                </Reveal>
              );
            })}

            <Reveal delay={0.1} className="sm:col-span-2">
              <div className="flex flex-col gap-4 rounded-2xl border border-accent/25 bg-gradient-to-r from-accent/[0.12] via-surface/50 to-transparent p-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-mint/25 bg-accent/15 text-mint">
                    <MessageCircle className="h-4 w-4" aria-hidden />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-mint">{lang === "ar" ? "أسرع رد" : "Fastest reply"}</p>
                    <p className="mt-1 text-[13px] text-ink">WhatsApp · {profile.phone}</p>
                    <p className="mt-0.5 text-[12px] text-muted">{lang === "ar" ? "الملاحظات الصوتية والأسئلة السريعة مرحب بها." : "Voice notes and quick questions welcome."}</p>
                  </div>
                </div>
                <a
                  href={profile.whatsapp}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="btn-primary shrink-0 px-4 py-2.5 text-[13px]"
                >
{lang === "ar" ? "راسل عبر WhatsApp" : "Message on WhatsApp"}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.08}>
            <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-accent/20 bg-gradient-to-br from-accent/[0.1] via-surface/60 to-base p-6">
              <div className="pointer-events-none absolute -bottom-16 -right-10 h-48 w-48 rounded-full bg-accent/10 blur-3xl" aria-hidden />
              <div className="relative">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-mint">{lang === "ar" ? "التوفر" : "Availability"}</p>
                <h3 className="mt-3 font-display text-xl font-medium leading-snug text-ink">
{lang === "ar" ? "أقبل مشاريع أتمتة وواجهة خلفية جديدة." : "Taking on new automation and backend projects."}
                </h3>
                <p className="mt-3 text-[13px] leading-relaxed text-muted">
{lang === "ar" ? "أفضل brief يصف العملية، والأدوات المستخدمة، وما يجب أن يحدث عند الفشل. سأتابع من هناك." : "The best brief describes the process, the tools already in use, and what should happen when something fails. I'll take it from there."}
                </p>
              </div>
              <dl className="relative mt-8 space-y-3 border-t border-white/[0.08] pt-5">
                <div className="flex items-center justify-between gap-3">
                  <dt className="font-mono text-[11px] text-muted/70">{lang === "ar" ? "التعاون" : "Engagement"}</dt>
                  <dd className="text-[12px] text-ink">{lang === "ar" ? "Freelance · تعاون" : "Freelance · Collaboration"}</dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="font-mono text-[11px] text-muted/70">{lang === "ar" ? "مقيم في" : "Based in"}</dt>
                  <dd className="text-[12px] text-ink">{profile.location}</dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="font-mono text-[11px] text-muted/70">{lang === "ar" ? "التركيز" : "Focus"}</dt>
                  <dd className="text-[12px] text-ink">{lang === "ar" ? "AI · واجهة خلفية · أتمتة" : "AI · Backend · Automation"}</dd>
                </div>
              </dl>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
