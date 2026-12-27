import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Github, Linkedin, Menu, X } from "lucide-react";
import { profile } from "../data/content";
import { useContent } from "../data/content";
import { useLang } from "../i18n/LanguageContext";
import { t } from "../i18n/translations";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const { navLinks } = useContent();
  const { lang, setLang } = useLang();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`transition-all duration-300 ease-smooth ${
          scrolled || open
            ? "border-b border-white/[0.07] bg-base/80 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="shell flex h-16 items-center justify-between gap-4 sm:h-[72px]">
          <a
            href="#home"
            className="group flex items-center gap-2 font-mono text-lg font-medium tracking-tight text-ink"
            aria-label="Abdelrahman Mohamed Attia — home"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-[13px] font-semibold transition-colors duration-200 group-hover:border-accent/50 group-hover:text-mint">
              {profile.monogram}
            </span>
            <span className="hidden font-display text-sm font-medium tracking-wide text-muted sm:block">
              abdelrahman<span className="text-mint">.</span>dev
            </span>
          </a>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-0.5 rounded-full border border-white/[0.07] bg-surface/50 p-1 backdrop-blur xl:gap-1">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    aria-current={active === link.id ? "true" : undefined}
                    className={`relative block whitespace-nowrap rounded-full px-3 py-1.5 text-[13px] transition-colors duration-200 xl:px-3.5 ${
                      active === link.id ? "text-ink" : "text-muted hover:text-ink"
                    }`}
                  >
                    {active === link.id ? (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-0 rounded-full border border-accent/25 bg-accent/10"
                        transition={{ type: "spring", stiffness: 400, damping: 34 }}
                      />
                    ) : null}
                    <span className="relative">{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer noopener"
              className="hidden h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-muted transition-colors duration-200 hover:border-accent/50 hover:text-mint sm:flex"
              aria-label="GitHub profile"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              className="hidden h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-muted transition-colors duration-200 hover:border-accent/50 hover:text-mint sm:flex"
              aria-label="LinkedIn profile"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={() => setLang(lang === "en" ? "ar" : "en")}
              className="hidden h-9 items-center gap-1.5 rounded-lg border border-white/10 px-3 text-[12px] font-medium text-muted transition-colors duration-200 hover:border-accent/50 hover:text-mint lg:flex"
              aria-label={t("language", lang)}
            >
              {lang === "en" ? "AR" : "EN"}
            </button>
            <a href="#contact" className="hidden whitespace-nowrap rounded-lg bg-accent px-4 py-2 text-[13px] font-medium text-white shadow-[0_10px_26px_-12px_rgba(10,102,194,0.9)] transition-colors duration-200 hover:bg-[#0E7AE0] lg:block">
              {t("hireMe", lang)}
            </a>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-navigation"
              aria-label={open ? t("closeMenu", lang) : t("openMenu", lang)}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-ink lg:hidden"
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <AnimatePresence initial={false}>
          {open ? (
            <motion.div
              id="mobile-navigation"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden lg:hidden"
            >
              <nav aria-label="Mobile" className="shell pb-5">
                <ul className="grid gap-1 border-t border-white/[0.07] pt-4">
                  {navLinks.map((link, index) => (
                    <li key={link.id}>
                      <a
                        href={`#${link.id}`}
                        onClick={(event) => {
                          event.preventDefault();
                          setOpen(false);
                          // Wait for the collapsing menu to unmount, then scroll.
                          window.setTimeout(() => {
                            const target = document.getElementById(link.id);
                            if (!target) return;
                            history.replaceState(null, "", `#${link.id}`);
                            target.scrollIntoView({
                              behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
                              block: "start",
                            });
                          }, 120);
                        }}
                        className={`flex items-center justify-between rounded-lg px-3 py-3 text-sm transition-colors ${
                          active === link.id ? "bg-accent/10 text-mint" : "text-muted hover:bg-white/[0.03] hover:text-ink"
                        }`}
                      >
                        {link.label}
                        <span className="font-mono text-[10px] text-muted/60">0{index + 1}</span>
                      </a>
                    </li>
                  ))}
                </ul>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setLang(lang === "en" ? "ar" : "en")}
                    className="flex items-center justify-center gap-2 rounded-lg border border-white/10 px-3 py-2.5 text-xs text-muted transition-colors hover:text-ink"
                  >
                    {lang === "en" ? "العربية" : "English"}
                  </button>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="flex items-center justify-center gap-2 rounded-lg border border-white/10 px-3 py-2.5 text-xs text-muted transition-colors hover:text-ink"
                  >
                    <Github className="h-3.5 w-3.5" /> GitHub
                  </a>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="flex items-center justify-center gap-2 rounded-lg border border-white/10 px-3 py-2.5 text-xs text-muted transition-colors hover:text-ink"
                  >
                    <Linkedin className="h-3.5 w-3.5" /> LinkedIn
                  </a>
                </div>
              </nav>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </header>
  );
}
