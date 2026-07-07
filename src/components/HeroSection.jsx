import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, MessagesSquare, Play } from "lucide-react";

export function HeroSection() {
  const videoRef = useRef(null);
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const savesData = navigator.connection?.saveData;

    if (prefersReducedMotion || savesData) return undefined;

    const scheduleIdle = window.requestIdleCallback || ((callback) => window.setTimeout(callback, 900));
    const cancelIdle = window.cancelIdleCallback || window.clearTimeout;
    const idleId = scheduleIdle(() => setShouldLoadVideo(true), { timeout: 1600 });

    return () => cancelIdle(idleId);
  }, []);

  useEffect(() => {
    if (!shouldLoadVideo || !videoRef.current) return;

    videoRef.current.load();
    const playPromise = videoRef.current.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {});
    }
  }, [shouldLoadVideo]);

  return (
      <section className="hero section-shell" id="hero">
        <video
          ref={videoRef}
          className="hero-video"
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          poster="/media/hero-showcase.jpg"
          aria-hidden="true"
          tabIndex="-1"
        >
          {shouldLoadVideo && <source src="/media/hero-background.mp4" type="video/mp4" />}
        </video>
        <div className="hero-shade" />
        <div className="hero-content container">
          <div className="hero-left">
            <p className="eyebrow">
              AIGC Video Generator / AI Short Drama / Visual Production
            </p>
            <h1 aria-label="AIGC 视频生成师">
              <span>AIGC</span>
              <span>视频</span>
              <span>生成师</span>
              <i>.</i>
            </h1>
            <p className="hero-subtitle">AI Video Generator</p>
            <p className="hero-copy">
              聚焦 AI 视频生成、AI 短剧制作、真人短剧 AI 复刻与商业试稿交付。
              具备从剧本拆解、资产提取、提示词优化到视频生成、剪辑和团队统筹的全流程经验。
            </p>
            <div className="hero-actions">
              <a className="primary-btn" href="#projects">
                查看精选项目
                <ArrowUpRight size={18} />
              </a>
              <a className="ghost-btn" href="#about">
                <Play size={17} />
                了解经历
              </a>
            </div>
            <div className="hero-index">
              <span>项目方向</span>
              <strong>AI 短剧 / 真人复刻 / 商业交付</strong>
            </div>
          </div>

          <div className="hero-visual" aria-hidden="true">
            <img
              className="visual-blur-layer"
              src="/media/hero-showcase.jpg"
              alt=""
            />
            <div className="visual-orbit visual-orbit-one" />
            <div className="visual-orbit visual-orbit-two" />
            <div className="visual-core visual-showcase-card">
              <img
                className="visual-showcase-image"
                src="/media/hero-showcase.jpg"
                alt="灵牌镇世：废柴少年的仙途逆袭 AI 视频封面"
              />
            </div>
            <div className="visual-wing visual-wing-left" />
            <div className="visual-wing visual-wing-right" />
            <div className="visual-chip">
              <MessagesSquare size={16} />
              Prompt / Asset / Shot
            </div>
          </div>
        </div>
      </section>

  );
}