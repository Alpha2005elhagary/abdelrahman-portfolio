import { Suspense, lazy, useEffect, useRef, useState } from "react";
import { Box, Move3d, Orbit, Sparkles } from "lucide-react";
import { spatialGroups, spatialNodes, type SpatialGroup } from "../data/spatial";
import { useLang } from "../i18n/LanguageContext";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";
import { SpatialLite } from "./ui/SpatialLite";

const SpatialCanvas = lazy(() => import("./ui/SpatialCanvas"));

/** Reduced motion, data saver or a weak device gets the static map instead of the 3D chunk. */
function prefersLiteMode() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return true;
  const nav = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number };
  if (nav.connection?.saveData) return true;
  const cores = nav.hardwareConcurrency ?? 8;
  const memory = nav.deviceMemory ?? 8;
  return cores <= 4 || memory <= 4;
}

const highlights = (lang: "en" | "ar") => [
  { Icon: Orbit, title: lang === "ar" ? "3 مناظير + دوران حر" : "3 viewpoints + free orbit", copy: lang === "ar" ? "زر المنظور يبدّل بين الكرة الكاملة، لقطة قريبة من القلب، ومنظور علوي. اسحب أو مرّر لتدوير المشهد. كل عقدة هي أداة في التقنية." : "The view button cycles the full sphere, a core close-up and a top view. Drag or swipe to rotate the scene. Every node is a tool in the stack." },
  { Icon: Box, title: lang === "ar" ? "3D حقيقي، WebGL" : "Real 3D, real WebGL", copy: lang === "ar" ? "يُعرض live في المتصفح — لا فيديو، لا صورة ثابتة." : "Rendered live in the browser — no video, no static image." },
  { Icon: Sparkles, title: lang === "ar" ? "اضغط AR، يوجد في غرفتك" : "Tap AR, place it in your room", copy: lang === "ar" ? "اضغط زر AR: وجّه الكاميرا لسطح واضغط لوضع الرسم هناك. يعمل بـ WebXR، ولو مش متاح يستخدم كاميرا الهاتف." : "Press AR: aim at a flat surface and tap to place the graph in the room. It uses WebXR, and falls back to the phone camera when WebXR is missing." },
];

const groupOrder: SpatialGroup[] = ["ai", "backend", "automation"];

export function Spatial() {
  const frameRef = useRef<HTMLDivElement>(null);
  const [lite] = useState(prefersLiteMode);
  const [enable3D, setEnable3D] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { lang } = useLang();
  const showCanvas = lite ? enable3D : mounted;

  useEffect(() => {
    // Lite devices never fetch the 3D chunk unless the visitor asks for it.
    if (lite) return;
    const frame = frameRef.current;
    if (!frame || mounted) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setMounted(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px" },
    );
    observer.observe(frame);
    return () => observer.disconnect();
  }, [lite, mounted]);

  return (
    <section id="spatial" aria-labelledby="spatial-title" className="section">
      <div className="shell">
        <SectionHeading
          id="spatial-title"
          label="04 — Spatial"
          title={
            <>
              {lang === "ar" ? "ادخل" : "Step inside"}{" "}
              <span className="bg-gradient-to-r from-mint to-accent bg-clip-text text-transparent">{lang === "ar" ? "التقنية" : "the stack"}</span>
            </>
          }
          description={lang === "ar" ? "خريطة 3D live لكيفية اتصال الأجزاء — نماذج، خدمات، وصمغ الأتمتة بينها. مرّر على أي عقدة لرؤية اسمها، أو اضغط AR لوضع الرسم في غرفتك بكاميرا الهاتف، وEnter VR لو عندك headset." : "A live 3D map of how the pieces connect — models, services and the automation glue around them. Hover a node to read its name, press AR to place the graph in your room through the phone camera, or Enter VR with a headset."}
          aside={
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted/70">
              {spatialNodes.length} {lang === "ar" ? "عقدة" : "nodes"} · WebGL + WebXR + AR
            </p>
          }
        />

        <Reveal delay={0.05} className="mt-10">
          <div
            ref={frameRef}
            className="panel relative h-[330px] overflow-hidden bg-[#060E18] sm:h-[420px] lg:h-[470px]"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(10,102,194,0.22),transparent_62%)]"
            />
            <div aria-hidden className="pointer-events-none absolute inset-0 bg-grid opacity-40" />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#060E18] to-transparent"
            />

            {lite && !enable3D ? (
              <SpatialLite onEnable3D={() => setEnable3D(true)} />
            ) : showCanvas ? (
              <Suspense
                fallback={
                  <div className="absolute inset-0 flex items-center justify-center">
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted/60">{lang === "ar" ? "جارٍ تحضير مشهد 3D…" : "Preparing 3D scene…"}</p>
                  </div>
                }
              >
                <SpatialCanvas lowPower={lite} />
              </Suspense>
            ) : null}
          </div>
        </Reveal>

        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {highlights(lang).map(({ Icon, title, copy }, index) => (
            <Reveal key={title} delay={0.05 + index * 0.04}>
              <div className="flex h-full items-start gap-3 rounded-xl border border-white/[0.07] bg-surface/40 p-4">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-accent/10 text-mint">
                  <Icon className="h-3.5 w-3.5" aria-hidden />
                </span>
                <div>
                  <p className="text-[13px] font-medium text-ink">{title}</p>
                  <p className="mt-1 text-[12px] leading-relaxed text-muted/90">{copy}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1} className="mt-6">
          <div className="flex flex-col gap-4 rounded-xl border border-white/[0.07] bg-surface/30 p-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
            <div className="flex flex-wrap gap-x-6 gap-y-3">
              {groupOrder.map((group) => (
                <div key={group} className="flex items-center gap-2">
                  <span
                    aria-hidden
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: spatialGroups[group].color }}
                  />
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted/80">
                    {spatialGroups[group].label}
                  </span>
                </div>
              ))}
            </div>
            <p className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted/50">
              <Move3d className="h-3.5 w-3.5" aria-hidden />
              Desktop · mobile · headset
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
