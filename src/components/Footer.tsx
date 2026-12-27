import { ArrowUp, Github, Linkedin } from "lucide-react";
import { useContent } from "../data/content";
import { useLang } from "../i18n/LanguageContext";
import { Avatar } from "./ui/Avatar";

export function Footer() {
  const { lang } = useLang();
  const { navLinks, profile } = useContent();
  return (
    <footer className="border-t border-white/[0.07] bg-base">
      <div className="shell py-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <a href="#home" className="group inline-flex items-center gap-2.5 font-display text-sm font-medium text-ink">
              <Avatar className="h-8 w-8 text-[11px]" ring={false} />
              Abdelrahman Mohamed Attia
            </a>
            <p className="mt-3 text-[12.5px] leading-relaxed text-muted">
              {lang === "ar" ? "مهندس برمجيات · مهندس أتمتة ذكاء اصطناعي" : "Software Engineer · AI Automation Engineer"}
              <br />
              {lang === "ar" ? "أنظمة خلفية، وكلاء AI، وأتمتة سير العمل." : "Backend systems, AI agents and workflow automation."}
            </p>
            <div className="mt-4 flex items-center gap-2">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="GitHub profile (opens in a new tab)"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 text-muted transition-colors hover:border-accent/40 hover:text-mint"
              >
                <Github className="h-3.5 w-3.5" aria-hidden />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="LinkedIn profile (opens in a new tab)"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 text-muted transition-colors hover:border-accent/40 hover:text-mint"
              >
                <Linkedin className="h-3.5 w-3.5" aria-hidden />
              </a>
              <a
                href="#home"
                className="ml-1 inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-2.5 py-1.5 font-mono text-[10px] text-muted transition-colors hover:border-accent/40 hover:text-ink"
              >
                <ArrowUp className="h-3 w-3" aria-hidden /> {lang === "ar" ? "العودة للأعلى" : "Back to top"}
              </a>
            </div>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-10 gap-y-2 sm:grid-cols-3">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className="text-[12.5px] text-muted transition-colors duration-200 hover:text-ink"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-9 flex flex-col gap-2 border-t border-white/[0.06] pt-5 text-[11px] text-muted/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Abdelrahman Mohamed Attia. {lang === "ar" ? "جميع الحقوق محفوظة." : "All rights reserved."}</p>
          <p className="font-mono">{lang === "ar" ? "مبني بـ React, TypeScript و Tailwind CSS" : "Built with React, TypeScript & Tailwind CSS"}</p>
        </div>
      </div>
    </footer>
  );
}
