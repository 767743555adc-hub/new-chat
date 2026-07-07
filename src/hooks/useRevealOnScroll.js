import { useEffect } from "react";

const revealSelectors = [
  ".section-head",
  ".portrait-glow",
  ".about-copy",
  ".glow-card-frame",
  ".tag-cloud span",
  ".contact-inner > *",
];

export function useRevealOnScroll() {
  useEffect(() => {
    const revealItems = Array.from(document.querySelectorAll(revealSelectors.join(",")));

    document.body.classList.add("reveal-armed");
    revealItems.forEach((item, index) => {
      item.classList.add("reveal-item");
      item.style.setProperty("--reveal-delay", `${Math.min(index % 8, 6) * 70}ms`);
    });

    const revealAll = () => {
      revealItems.forEach((item) => item.classList.add("is-revealed"));
    };

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      revealAll();
      return () => {
        document.body.classList.remove("reveal-armed");
      };
    }

    const fallbackTimer = window.setTimeout(revealAll, 1800);
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      {
        rootMargin: "0px 0px -4% 0px",
        threshold: 0.08,
      },
    );

    revealItems.forEach((item) => revealObserver.observe(item));

    return () => {
      window.clearTimeout(fallbackTimer);
      revealObserver.disconnect();
      document.body.classList.remove("reveal-armed");
    };
  }, []);
}