import { ArrowUpRight, Code2, FileScan, Plug, Send, Server, Smartphone, Sparkles, Table2, Workflow } from "lucide-react";
import { type ServiceIcon } from "../data/content";
import { useContent } from "../data/content";
import { useLang } from "../i18n/LanguageContext";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";
import { TiltCard } from "./ui/TiltCard";

const icons: Record<ServiceIcon, typeof Workflow> = {
  workflow: Workflow,
  sparkles: Sparkles,
  server: Server,
  table: Table2,
  send: Send,
  scan: FileScan,
  code: Code2,
  plug: Plug,
  smartphone: Smartphone,
};

export function Services() {
  const { lang } = useLang();
  const { services } = useContent();
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="section border-y border-white/[0.05] bg-surface/20"
    >
      <div className="shell">
        <SectionHeading
          id="services-title"
          label="05 — Services"
          title={lang === "ar" ? "ما يمكنني بناؤه لك" : "What I can build for you"}
          description={lang === "ar" ? " engagements freelance عبر الأتمتة، ودمج AI، وPython وهندسة الواجهة الخلفية، وتطبيقات الجوال، ومعالجة المستندات." : "Freelance engagements across automation, AI integration, Python and backend engineering, mobile apps and document processing."}
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = icons[service.icon];
            return (
              <Reveal key={service.title} as="article" delay={index * 0.04} className="h-full">
                <TiltCard max={7}>
                <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.07] bg-base/50 p-5 transition-all duration-300 ease-smooth hover:border-accent/40 hover:bg-surface/70 sm:p-6">
                  <div className="flex items-start justify-between gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-mint transition-colors duration-300 group-hover:border-accent/40 group-hover:bg-accent/10 group-hover:text-mint">
                      <Icon className="h-[18px] w-[18px]" aria-hidden />
                    </span>
                    <span className="font-mono text-[11px] text-muted/40 transition-colors duration-300 group-hover:text-mint/60">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-[16px] font-medium tracking-tight text-ink">{service.title}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-muted">{service.description}</p>

                  <ul className="mt-4 space-y-1.5 border-t border-white/[0.06] pt-4">
                    {service.items.map((item) => (
                      <li key={item} className="flex gap-2 text-[12.5px] leading-relaxed text-muted/85">
                        <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-accent/50" aria-hidden />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.05} className="mt-6">
          <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-accent/20 bg-gradient-to-r from-accent/[0.08] via-surface/40 to-transparent p-5 sm:flex-row sm:items-center sm:p-6">
            <div>
              <p className="font-display text-[15px] font-medium text-ink">{lang === "ar" ? "هل لديك سير عمل أو نظام في الذهن؟" : "Have a workflow or system in mind?"}</p>
              <p className="mt-1 text-[13px] text-muted">
                {lang === "ar" ? "أخبرني بالعملية التي تريد أتمتتها، أو الواجهة الخلفية التي تحتاجها." : "Tell me the process you want automated, or the backend you need built."}
              </p>
            </div>
            <a href="#contact" className="btn-primary shrink-0 px-4 py-2.5 text-[13px]">
{lang === "ar" ? "ابدأ محادثة" : "Start a conversation"}
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
