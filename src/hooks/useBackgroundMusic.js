import { useEffect } from "react";

export function useBackgroundMusic({ audioRef, isDucked, normalVolume, duckedVolume }) {
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return undefined;

    audio.volume = normalVolume;

    const playMusic = () => {
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {});
      }
    };

    playMusic();

    const retryEvents = ["pointerdown", "keydown", "touchstart", "scroll"];
    retryEvents.forEach((eventName) => {
      window.addEventListener(eventName, playMusic, { once: true, passive: true });
    });

    return () => {
      retryEvents.forEach((eventName) => {
        window.removeEventListener(eventName, playMusic);
      });
    };
  }, [audioRef, normalVolume]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return undefined;

    const targetVolume = isDucked ? duckedVolume : normalVolume;
    const startVolume = audio.volume;
    const duration = 760;
    const startTime = performance.now();
    let frameId = 0;

    if (!isDucked && audio.paused) {
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {});
      }
    }

    const fadeVolume = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const easedProgress = 1 - (1 - progress) * (1 - progress);
      audio.volume = startVolume + (targetVolume - startVolume) * easedProgress;

      if (progress < 1) {
        frameId = requestAnimationFrame(fadeVolume);
      }
    };

    frameId = requestAnimationFrame(fadeVolume);

    return () => {
      cancelAnimationFrame(frameId);
    };
  }, [audioRef, duckedVolume, isDucked, normalVolume]);
}