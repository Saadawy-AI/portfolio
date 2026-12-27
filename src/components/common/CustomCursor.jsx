import { useEffect, useRef, useState } from "react";

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const ringRef = useRef(null);
  const dotRef = useRef(null);

  useEffect(() => {
    const pointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updateEnabled = () => {
      const next = pointerQuery.matches && !motionQuery.matches;
      setEnabled(next);
      document.body.classList.toggle("has-custom-cursor", next);
    };

    const handleMove = (event) => {
      if (!pointerQuery.matches || motionQuery.matches) return;
      const transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
      if (dotRef.current) dotRef.current.style.transform = transform;
      if (ringRef.current) ringRef.current.style.transform = transform;
    };

    const handleOver = (event) => {
      if (!pointerQuery.matches || motionQuery.matches || !ringRef.current) return;
      ringRef.current.classList.toggle(
        "is-interactive",
        Boolean(event.target?.closest?.("a, button, [role='button'], input, textarea, select, summary"))
      );
    };

    const handleLeave = () => {
      if (ringRef.current) ringRef.current.style.opacity = "0";
      if (dotRef.current) dotRef.current.style.opacity = "0";
    };

    const handleEnter = () => {
      if (ringRef.current) ringRef.current.style.opacity = "1";
      if (dotRef.current) dotRef.current.style.opacity = "1";
    };

    updateEnabled();
    pointerQuery.addEventListener?.("change", updateEnabled);
    motionQuery.addEventListener?.("change", updateEnabled);
    window.addEventListener("pointermove", handleMove, { passive: true });
    document.addEventListener("pointerover", handleOver, true);
    document.addEventListener("pointerout", handleOver, true);
    document.addEventListener("pointerleave", handleLeave);
    document.addEventListener("pointerenter", handleEnter);

    return () => {
      pointerQuery.removeEventListener?.("change", updateEnabled);
      motionQuery.removeEventListener?.("change", updateEnabled);
      window.removeEventListener("pointermove", handleMove);
      document.removeEventListener("pointerover", handleOver, true);
      document.removeEventListener("pointerout", handleOver, true);
      document.removeEventListener("pointerleave", handleLeave);
      document.removeEventListener("pointerenter", handleEnter);
      document.body.classList.remove("has-custom-cursor");
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div ref={ringRef} aria-hidden="true" className="custom-cursor-ring" />
      <div ref={dotRef} aria-hidden="true" className="custom-cursor-dot" />
    </>
  );
}
