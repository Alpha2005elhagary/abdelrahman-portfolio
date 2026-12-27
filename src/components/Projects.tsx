import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, Github } from "lucide-react";
import { type Project } from "../data/content";
import { useContent } from "../data/content";
import { useLang } from "../i18n/LanguageContext";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";
import { TiltCard } from "./ui/TiltCard";

type ProjectCardProps = { project: Project; index: number; delay?: number };

function ProjectCard({ project, index, delay = 0 }: ProjectCardProps) {
  const [expanded, setExpanded] = useState(false);
  const { lang } = useLang();
  const { projectImages } = useContent();
  const visibleFeatures = expanded ? project.features : project.features.slice(0, 4);
  const hiddenCount = project.features.length - visibleFeatures.length;

  return (
    <TiltCard max={5} className="h-full">
      <motion.article
        layout
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          opacity: { duration: 0.4, delay, ease: [0.22, 1, 0.36, 1] },
          y: { duration: 0.4, delay, ease: [0.22, 1, 0.36, 1] },
        }}
        className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border bg-surface/50 transition-colors duration-300 ease-smooth hover:border-accent/40 hover:bg-surface/80 ${
          project.featured ? "border-accent/35 shadow-[0_0_0_1px_rgba(10,102,194,0.15),0_24px_60px_-40px_rgba(112,181,249,0.55)]" : "border-white/[0.07]"
        }`}
      >
        <div
          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-mint/70 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          aria-hidden
        />

        <div className="relative h-32 overflow-hidden sm:h-36">
          <img
            src={projectImages[project.category]}
            alt=""
            loading="lazy"
            decoding="async"
            className="h-full w-full scale-105 object-cover opacity-75 transition-all duration-[900ms] ease-smooth group-hover/tilt:scale-110 group-hover/tilt:opacity-100"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-surface via-surface/45 to-transparent"
            aria-hidden
          />
          <div
            className="absolute inset-0 bg-gradient-to-br from-accent/25 via-transparent to-mint/10 opacity-0 transition-opacity duration-500 group-hover/tilt:opacity-100"
            aria-hidden
          />
        </div>

        <div className="flex flex-1 flex-col p-5 pt-4 sm:p-6 sm:pt-4">
          <div className="flex items-start justify-between gap-3">
            <span className="font-mono text-[11px] text-muted/60">{String(index + 1).padStart(2, "0")}</span>
            <div className="flex items-center gap-2">
              {project.featured ? (
                <span className="rounded-md border border-accent/40 bg-accent/15 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-mint">
                  ★ {lang === "ar" ? "مميز" : "Featured"}
                </span>
              ) : null}
              {project.status ? (
                <span className="rounded-md border border-mint/25 bg-mint/[0.07] px-2 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-mint">
                  {project.status}
                </span>
              ) : null}
              {project.demo ? (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex h-7 items-center gap-1 rounded-md border border-mint/30 bg-mint/[0.07] px-2 font-mono text-[10px] text-mint transition-colors duration-200 hover:border-mint/60 hover:bg-mint/15"
                >
                  {lang === "ar" ? "تجربة مباشرة" : "Live demo"}
                  <ArrowUpRight className="h-3 w-3" aria-hidden />
                </a>
              ) : null}
              {project.href ? (
                <a
                  href={project.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={`${project.title} source code on GitHub`}
                  className="flex h-7 w-7 items-center justify-center rounded-md border border-white/10 text-muted transition-colors duration-200 hover:border-accent/40 hover:text-mint"
                >
                  <Github className="h-3.5 w-3.5" aria-hidden />
                </a>
              ) : null}
            </div>
          </div>

          <h3 className="mt-3 font-display text-[17px] font-medium leading-snug tracking-tight text-ink">
            {project.title}
          </h3>
          <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-mint/85">{project.tag}</p>
          <p className="mt-3.5 text-[13px] leading-relaxed text-muted">{project.summary}</p>

          <ul className="mt-4 space-y-1.5">
            {visibleFeatures.map((feature) => (
              <li key={feature} className="flex gap-2 text-[12.5px] leading-relaxed text-muted/90">
                <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-accent/70" aria-hidden />
                {feature}
              </li>
            ))}
          </ul>

          {project.features.length > 4 ? (
            <button
              type="button"
              onClick={() => setExpanded((value) => !value)}
              aria-expanded={expanded}
              className="mt-3 inline-flex w-fit items-center gap-1.5 font-mono text-[11px] text-mint/90 transition-colors hover:text-ink"
            >
              {expanded ? (lang === "ar" ? "عرض أقل" : "Show less") : (lang === "ar" ? `عرض ${hiddenCount} المزيد` : `Show ${hiddenCount} more`)}
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${expanded ? "rotate-180" : ""}`}
                aria-hidden
              />
            </button>
          ) : null}

          <div className="mt-auto flex flex-wrap gap-1.5 border-t border-white/[0.06] pt-4">
            <span className="sr-only">Technologies:</span>
            {project.tech.map((tech) => (
              <span key={tech} className="chip text-[10.5px]">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </motion.article>
    </TiltCard>
  );
}

export function Projects() {
  const { lang } = useLang();
  const { projects, projectCategories } = useContent();
  const allLabel = projectCategories[0];
  const [filter, setFilter] = useState<string>(allLabel);

  const filtered = useMemo(
    () => (filter === allLabel ? projects : projects.filter((project) => project.category === filter)),
    [filter, allLabel, projects],
  );

  return (
    <section id="projects" aria-labelledby="projects-title" className="section">
      <div className="shell">
        <SectionHeading
          id="projects-title"
          label="03 — Projects"
          title="Selected work"
          description="Systems built around real requirements: retrieval, agents, document pipelines and operational automation."
          aside={
            <a
              href="https://github.com/Alpha2005elhagary"
              target="_blank"
              rel="noreferrer noopener"
              className="group inline-flex items-center gap-2 rounded-lg border border-white/10 px-3.5 py-2 font-mono text-[11px] text-muted transition-colors duration-200 hover:border-accent/50 hover:text-ink"
            >
              <Github className="h-3.5 w-3.5" aria-hidden />
              {lang === "ar" ? "جميع المستودعات" : "All repositories"}
              <ArrowUpRight className="h-3 w-3 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
            </a>
          }
        />

        <Reveal delay={0.05} className="mt-9">
          <div className="flex flex-col gap-3 border-y border-white/[0.06] py-4 sm:flex-row sm:items-center sm:justify-between">
            <div
              role="group"
              aria-label="Filter projects by category"
              className="-mx-6 flex snap-x gap-1.5 overflow-x-auto px-6 pb-1 [scrollbar-width:none] sm:-mx-1 sm:px-1 [&::-webkit-scrollbar]:hidden"
            >
              {projectCategories.map((category) => {
                const isActive = filter === category;
                const count =
                  category === allLabel
                    ? projects.length
                    : projects.filter((project) => project.category === category).length;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setFilter(category)}
                    aria-pressed={isActive}
                    className={`shrink-0 snap-start rounded-full border px-3.5 py-1.5 text-[12px] transition-all duration-200 ease-smooth ${
                      isActive
                        ? "border-accent/60 bg-accent/15 text-mint"
                        : "border-white/10 text-muted hover:border-white/20 hover:text-ink"
                    }`}
                  >
                    {category}
                    <span className={`ml-1.5 font-mono text-[10px] ${isActive ? "text-mint/70" : "text-muted/50"}`}>
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
            <p aria-live="polite" className="font-mono text-[11px] text-muted/60">
              {filtered.length} {lang === "ar" ? "مشروع" : filtered.length === 1 ? "project" : "projects"}
              {filter !== allLabel ? ` · ${filter}` : ""}
            </p>
          </div>
        </Reveal>

        <div className="mt-8 grid items-start gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} delay={Math.min(index, 8) * 0.045} />
          ))}
        </div>

        <p className="mt-8 font-mono text-[11px] leading-relaxed text-muted/50">
          {lang === "ar" ? "المشاريع المميزة كمشروع تخرج أو مفهوم هي أعمال أكاديمية أو مفاهيمية. تُعرض فقط الروابط التي يوفرها المؤلف." : "Projects marked as Graduation Project or Concept are academic or conceptual work. Only links provided by the author are shown."}
        </p>
      </div>
    </section>
  );
}
