import { useEffect, useState } from "react";
import LiquidChrome from "./LiquidChrome.jsx";

const liquidBaseColor = [0.00392156862745098, 0.11372549019607843, 0.10980392156862745];

export function LiquidBackdrop() {
  const [canRenderWebGL, setCanRenderWebGL] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return undefined;

    const scheduleIdle = window.requestIdleCallback || ((callback) => window.setTimeout(callback, 900));
    const cancelIdle = window.cancelIdleCallback || window.clearTimeout;
    const idleId = scheduleIdle(() => setCanRenderWebGL(true), { timeout: 1800 });

    return () => cancelIdle(idleId);
  }, []);

  return (
    <div className="post-hero-liquid-bg" aria-hidden="true">
      {canRenderWebGL ? (
        <LiquidChrome
          baseColor={liquidBaseColor}
          speed={0.36}
          amplitude={0.28}
          frequencyX={2.4}
          frequencyY={1.7}
          interactive={false}
        />
      ) : (
        <div className="liquidChrome-container liquidChrome-fallback" />
      )}
    </div>
  );
}