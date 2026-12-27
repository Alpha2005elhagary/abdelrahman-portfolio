import { spatialGroups, spatialLinks, spatialNodes, type SpatialGroup } from "../../data/spatial";
import { useLang } from "../../i18n/LanguageContext";

const W = 640;
const H = 360;
const CX = W / 2;
const CY = H / 2;
const R = 156;
const GOLDEN = Math.PI * (3 - Math.sqrt(5));

/** Same sphere layout as the WebGL scene, flattened into a static 2D map. */
const nodes = spatialNodes.map((node, index) => {
  const y = 1 - (index / Math.max(1, spatialNodes.length - 1)) * 2;
  const ring = Math.sqrt(Math.max(0, 1 - y * y));
  const theta = GOLDEN * index;
  const x = Math.cos(theta) * ring;
  const z = Math.sin(theta) * ring;
  return { ...node, sx: CX + x * R * 0.95 * (1 + z * 0.1), sy: CY + y * R * 0.64 + z * 12, z };
});

const nodeById = new Map(nodes.map((node) => [node.id, node]));
const groupColor = (group: SpatialGroup) => spatialGroups[group].color;

const links = spatialLinks
  .map(([from, to]) => {
    const a = nodeById.get(from);
    const b = nodeById.get(to);
    if (!a || !b) return null;
    const midX = (a.sx + b.sx) / 2;
    const midY = (a.sy + b.sy) / 2;
    const dx = midX - CX;
    const dy = midY - CY;
    const dist = Math.hypot(dx, dy) || 1;
    const bow = 18 + Math.hypot(b.sx - a.sx, b.sy - a.sy) * 0.12;
    const cx = midX + (dx / dist) * bow;
    const cy = midY + (dy / dist) * bow;
    return `M${a.sx.toFixed(1)} ${a.sy.toFixed(1)} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${b.sx.toFixed(1)} ${b.sy.toFixed(1)}`;
  })
  .filter((path): path is string => Boolean(path));

const ordered = [...nodes].sort((a, b) => a.z - b.z);

export function SpatialLite({ onEnable3D }: { onEnable3D: () => void }) {
  const { lang } = useLang();
  const ar = lang === "ar";

  return (
    <div className="absolute inset-0">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="xMidYMid meet"
        className="absolute inset-0 h-full w-full"
        role="img"
        aria-label={`${ar ? "خريطة ثابتة لمجموعة التقنيات" : "Static map of the stack"}: ${spatialNodes.map((node) => node.label).join(", ")}`}
      >
        <defs>
          <radialGradient id="sp-core" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#70B5F9" stopOpacity="0.85" />
            <stop offset="45%" stopColor="#0A66C2" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#0A66C2" stopOpacity="0" />
          </radialGradient>
        </defs>

        <g fill="none" stroke="#70B5F9" strokeWidth="0.8">
          <ellipse cx={CX} cy={CY} rx={R * 0.97} ry={R * 0.64} strokeOpacity="0.16" />
          <ellipse cx={CX} cy={CY} rx={R * 0.95} ry={R * 0.36} strokeOpacity="0.1" transform={`rotate(28 ${CX} ${CY})`} />
          <ellipse cx={CX} cy={CY} rx={R * 0.95} ry={R * 0.36} strokeOpacity="0.1" transform={`rotate(-32 ${CX} ${CY})`} />
        </g>

        {nodes.map((node) => (
          <line
            key={`spoke-${node.id}`}
            x1={CX}
            y1={CY}
            x2={node.sx}
            y2={node.sy}
            stroke="#4C8DD0"
            strokeOpacity="0.22"
            strokeWidth="0.8"
          />
        ))}
        {links.map((path) => (
          <path key={path} d={path} fill="none" stroke="#4C8DD0" strokeOpacity="0.4" strokeWidth="1" />
        ))}

        <circle cx={CX} cy={CY} r="74" fill="url(#sp-core)" />
        <circle cx={CX} cy={CY} r="42" fill="none" stroke="#70B5F9" strokeOpacity="0.35" strokeWidth="1" />
        <polygon
          points={`${CX},${CY - 30} ${CX + 26},${CY - 15} ${CX + 26},${CY + 15} ${CX},${CY + 30} ${CX - 26},${CY + 15} ${CX - 26},${CY - 15}`}
          fill="none"
          stroke="#70B5F9"
          strokeOpacity="0.5"
          strokeWidth="1"
        />
        <circle cx={CX} cy={CY} r="13" fill="#0A66C2" fillOpacity="0.75" />

        {ordered.map((node) => {
          const color = groupColor(node.group);
          const dx = node.sx - CX;
          const dy = node.sy - CY;
          const centered = Math.abs(dx) < 26;
          const anchor = centered ? "middle" : dx >= 0 ? "start" : "end";
          const labelX = centered ? node.sx : node.sx + (dx >= 0 ? 9 : -9);
          const labelY = centered ? (dy < 0 ? node.sy - 10 : node.sy + 18) : node.sy + 3.5;
          return (
            <g key={node.id} opacity={0.62 + (node.z + 1) * 0.19}>
              <circle cx={node.sx} cy={node.sy} r="10.5" fill={color} fillOpacity="0.14" />
              <circle cx={node.sx} cy={node.sy} r="3.4" fill={color} />
              <circle cx={node.sx} cy={node.sy} r="1.3" fill="#EAF3FF" fillOpacity="0.9" />
              <text
                x={labelX}
                y={labelY}
                textAnchor={anchor}
                fill="#EAF3FF"
                stroke="#08111C"
                strokeWidth="3"
                strokeLinejoin="round"
                style={{ paintOrder: "stroke", fontFamily: "Inter, system-ui, sans-serif", fontSize: 11, fontWeight: 600 }}
              >
                {node.label}
              </text>
            </g>
          );
        })}
      </svg>

      <div className="pointer-events-none absolute inset-0 z-10 p-3 sm:p-4">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <span className="inline-flex max-w-[62%] items-center gap-1.5 truncate rounded-md border border-mint/25 bg-[#0B1624]/80 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-mint sm:max-w-none sm:text-[10px]">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-mint" aria-hidden />
            {ar ? "خريطة ثابتة · 3D موقوف" : "Static map · 3D off"}
          </span>
          <button
            type="button"
            onClick={onEnable3D}
            className="pointer-events-auto inline-flex items-center gap-1.5 rounded-md border border-mint/50 bg-mint/15 px-2.5 py-1.5 text-[11px] font-medium text-ink backdrop-blur transition-colors duration-200 hover:border-mint/70 hover:bg-mint/25"
          >
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden>
              <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z" strokeLinejoin="round" />
              <path d="M12 12l8-4.5M12 12v9M12 12L4 7.5" strokeLinejoin="round" />
            </svg>
            {ar ? "تحميل 3D" : "Load 3D"}
          </button>
        </div>

        <p className="absolute inset-x-3 bottom-3 font-mono text-[9px] uppercase tracking-[0.16em] text-muted/60 sm:inset-x-4 sm:bottom-4 sm:text-[10px]">
          {ar ? "3D موقوف لتقليل استهلاك البيانات والحركة على هذا الجهاز" : "3D is off to save data and motion on this device"}
        </p>
      </div>
    </div>
  );
}
