import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [interactive, setInteractive] = useState(false);
  const x = useMotionValue(-40);
  const y = useMotionValue(-40);
  const springX = useSpring(x, { stiffness: 420, damping: 34, mass: 0.35 });
  const springY = useSpring(y, { stiffness: 420, damping: 34, mass: 0.35 });

  useEffect(() => {
    const pointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateEnabled = () => {
      const next = pointerQuery.matches && !motionQuery.matches;
      setEnabled(next);
      document.body.classList.toggle("has-custom-cursor", next);
    };
    updateEnabled();
    pointerQuery.addEventListener?.("change", updateEnabled);
    motionQuery.addEventListener?.("change", updateEnabled);

    const handleMove = (event) => {
      x.set(event.clientX);
      y.set(event.clientY);
    };
    const handleOver = (event) => {
      setInteractive(Boolean(event.target?.closest?.("a, button, [role='button'], input, textarea, select, summary")));
    };
    const handleOut = (event) => {
      if (!event.relatedTarget) setInteractive(false);
    };

    if (pointerQuery.matches && !motionQuery.matches) {
      window.addEventListener("pointermove", handleMove, { passive: true });
      document.addEventListener("pointerover", handleOver, true);
      document.addEventListener("pointerout", handleOut, true);
    }

    return () => {
      pointerQuery.removeEventListener?.("change", updateEnabled);
      motionQuery.removeEventListener?.("change", updateEnabled);
      window.removeEventListener("pointermove", handleMove);
      document.removeEventListener("pointerover", handleOver, true);
      document.removeEventListener("pointerout", handleOut, true);
      document.body.classList.remove("has-custom-cursor");
    };
  }, [x, y]);

  if (!enabled) return null;

  return (
    <>
      <motion.div
        aria-hidden="true"
        className={`custom-cursor-ring ${interactive ? "is-interactive" : ""}`}
        style={{ x: springX, y: springY }}
      />
      <motion.div
        aria-hidden="true"
        className="custom-cursor-dot"
        style={{ x, y }}
      />
    </>
  );
}
