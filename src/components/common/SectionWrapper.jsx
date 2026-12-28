import { useEffect, useRef } from "react";

export default function SectionWrapper({ children, id }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const element = sectionRef.current;
    if (!element) return undefined;

    if (!("IntersectionObserver" in window)) return undefined;

    if (element.getBoundingClientRect().top < window.innerHeight) return undefined;

    element.classList.add("will-reveal");
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        element.classList.add("is-visible");
        observer.unobserve(element);
      }
    }, { rootMargin: "0px 0px -40px 0px" });

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div id={id} ref={sectionRef} className="section-reveal">
      {children}
    </div>
  );
}
