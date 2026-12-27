import { useRef, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";

type TiltCardProps = {
  children: ReactNode;
  className?: string;
  max?: number;
  glare?: boolean;
};

/**
 * 3D perspective wrapper: the card rotates towards the pointer and a light
 * glare follows it. Falls back to a plain 2D box for reduced-motion users.
 */
export function TiltCard({ children, className = "", max = 6, glare = true }: TiltCardProps) {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);

  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.5);
  const smoothX = useSpring(pointerX, { stiffness: 220, damping: 22, mass: 0.4 });
  const smoothY = useSpring(pointerY, { stiffness: 220, damping: 22, mass: 0.4 });

  const rotateY = useTransform(smoothX, [0, 1], [-max, max]);
  const rotateX = useTransform(smoothY, [0, 1], [max, -max]);
  const glareX = useTransform(smoothX, [0, 1], ["8%", "92%"]);
  const glareY = useTransform(smoothY, [0, 1], ["8%", "92%"]);
  const glareBackground = useMotionTemplate`radial-gradient(420px circle at ${glareX} ${glareY}, rgba(112, 181, 249, 0.16), transparent 62%)`;

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch") return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    pointerX.set((event.clientX - rect.left) / rect.width);
    pointerY.set((event.clientY - rect.top) / rect.height);
  };

  const handlePointerLeave = () => {
    pointerX.set(0.5);
    pointerY.set(0.5);
  };

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div
      ref={ref}
      className={`group/tilt ${className}`}
      style={{ perspective: "1100px" }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        transition={{ type: "spring", stiffness: 200, damping: 26 }}
        className="relative h-full will-change-transform"
      >
        {children}
        {glare ? (
          <motion.span
            aria-hidden
            style={{ background: glareBackground }}
            className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 ease-smooth group-hover/tilt:opacity-100"
          />
        ) : null}
      </motion.div>
    </div>
  );
}
