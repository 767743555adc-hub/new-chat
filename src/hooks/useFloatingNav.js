import { useEffect, useRef, useState } from "react";

export function useFloatingNav(thresholdRatio = 0.82) {
  const [isFloating, setIsFloating] = useState(false);
  const currentStateRef = useRef(false);

  useEffect(() => {
    let frameId = 0;

    const updateFloatingState = () => {
      frameId = 0;
      const threshold = window.innerHeight * thresholdRatio;
      const nextState = window.scrollY >= threshold;

      if (nextState !== currentStateRef.current) {
        currentStateRef.current = nextState;
        setIsFloating(nextState);
      }
    };

    const requestUpdate = () => {
      if (frameId === 0) {
        frameId = window.requestAnimationFrame(updateFloatingState);
      }
    };

    updateFloatingState();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);

    return () => {
      if (frameId !== 0) window.cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
    };
  }, [thresholdRatio]);

  return isFloating;
}