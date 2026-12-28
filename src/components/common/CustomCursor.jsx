import { useEffect, useRef, useState } from "react";
import { FaHandPointer } from "react-icons/fa";

const interactiveSelector = [
  "a",
  "button",
  "[role='button']",
  "[role='link']",
  "[role='menuitem']",
  "input[type='button']",
  "input[type='submit']",
  "input[type='reset']",
  "input[type='checkbox']",
  "input[type='radio']",
  "select",
  "summary",
  "[onclick]",
  "[tabindex]:not([tabindex='-1'])",
].join(", ");

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const ringRef = useRef(null);
  const dotRef = useRef(null);
  const handRef = useRef(null);
  const pointerPositionRef = useRef({ x: 0, y: 0, ready: false });

  useEffect(() => {
    const pointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const setCursorVisible = (visible) => {
      [ringRef.current, dotRef.current, handRef.current].forEach((element) => {
        element?.classList.toggle("is-visible", visible);
      });
    };

    const updateInteractiveState = (target) => {
      const isInteractive = Boolean(target?.closest?.(interactiveSelector));
      ringRef.current?.classList.toggle("is-interactive", isInteractive);
      dotRef.current?.classList.toggle("is-hidden", isInteractive);
      handRef.current?.classList.toggle("is-hovering", isInteractive);
    };

    const updateEnabled = () => {
      const next = pointerQuery.matches && !motionQuery.matches;
      setEnabled(next);
      document.body.classList.toggle("has-custom-cursor", next);
      if (!next) setCursorVisible(false);
    };

    const handleMove = (event) => {
      if (!pointerQuery.matches || motionQuery.matches) return;

      const { clientX, clientY } = event;
      pointerPositionRef.current = { x: clientX, y: clientY, ready: true };
      const transform = `translate3d(${clientX}px, ${clientY}px, 0)`;

      [ringRef.current, dotRef.current, handRef.current].forEach((element) => {
        if (element) element.style.transform = transform;
      });

      setCursorVisible(true);
      updateInteractiveState(document.elementFromPoint(clientX, clientY) || event.target);
    };

    const handleOver = (event) => {
      if (!pointerQuery.matches || motionQuery.matches) return;
      const nextTarget = event.type === "pointerout" ? event.relatedTarget : event.target;
      updateInteractiveState(nextTarget);
    };

    const handleScroll = () => {
      const pointerPosition = pointerPositionRef.current;
      if (!pointerQuery.matches || motionQuery.matches || !pointerPosition.ready) return;

      const target = document.elementFromPoint(pointerPosition.x, pointerPosition.y);
      updateInteractiveState(target);
    };

    const handleLeave = () => setCursorVisible(false);

    const handleEnter = () => {
      const pointerPosition = pointerPositionRef.current;
      if (!pointerPosition.ready || !pointerQuery.matches || motionQuery.matches) return;

      setCursorVisible(true);
      updateInteractiveState(document.elementFromPoint(pointerPosition.x, pointerPosition.y));
    };

    updateEnabled();
    pointerQuery.addEventListener?.("change", updateEnabled);
    motionQuery.addEventListener?.("change", updateEnabled);
    window.addEventListener("pointermove", handleMove, { passive: true });
    window.addEventListener("scroll", handleScroll, true);
    document.addEventListener("pointerover", handleOver, true);
    document.addEventListener("pointerout", handleOver, true);
    document.addEventListener("pointerleave", handleLeave);
    document.addEventListener("pointerenter", handleEnter);

    return () => {
      pointerQuery.removeEventListener?.("change", updateEnabled);
      motionQuery.removeEventListener?.("change", updateEnabled);
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("scroll", handleScroll, true);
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
      <div ref={handRef} aria-hidden="true" className="custom-cursor-hand">
        <FaHandPointer />
      </div>
    </>
  );
}
