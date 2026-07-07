import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

const reduceMotionQuery = "(prefers-reduced-motion: reduce)";

function getSectionCards(section) {
  return Array.from(section.querySelectorAll(":scope .glow-card-frame, :scope .tag-cloud span"));
}

export function usePortfolioMotion() {
  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia(reduceMotionQuery).matches;

    if (prefersReducedMotion) {
      document.body.classList.add("motion-ready");
      gsap.set(".opening-curtain", { display: "none" });
      return () => document.body.classList.remove("motion-ready");
    }

    const ctx = gsap.context(() => {
      document.body.classList.add("motion-ready");

      gsap.set(".opening-curtain", {
        clipPath: "inset(0% 0% 0% 0%)",
        autoAlpha: 1,
      });
      gsap.set(".opening-curtain span", {
        autoAlpha: 0,
        yPercent: 120,
        scaleY: 0.58,
        letterSpacing: "0.42em",
      });
      gsap.set(".site-nav", {
        autoAlpha: 0,
        y: -34,
        filter: "blur(12px)",
      });
      gsap.set(".hero-video", {
        scale: 1.08,
        autoAlpha: 0.22,
      });
      gsap.set(".hero .eyebrow", {
        autoAlpha: 0,
        x: -72,
        clipPath: "inset(0% 100% 0% 0%)",
      });
      gsap.set(".hero h1 > span", {
        autoAlpha: 0,
        yPercent: 118,
        scaleY: 0.58,
        rotateX: -18,
        clipPath: "inset(0% 0% 100% 0%)",
        transformOrigin: "0% 75%",
      });
      gsap.set(".hero h1 i", {
        autoAlpha: 0,
        scale: 0.2,
        x: -42,
      });
      gsap.set([".hero-subtitle", ".hero-copy", ".hero-actions", ".hero-index"], {
        autoAlpha: 0,
        y: 42,
        filter: "blur(10px)",
      });
      gsap.set([".visual-orbit", ".visual-wing", ".visual-chip"], {
        autoAlpha: 0,
        scale: 0.72,
        y: 38,
        filter: "blur(12px)",
      });
      gsap.set(".visual-core", {
        autoAlpha: 0,
        scale: 0.74,
        rotate: -8,
        y: 52,
        clipPath: "inset(12% 18% 22% 18%)",
        filter: "blur(10px)",
      });
      gsap.set(".visual-showcase-image", {
        scale: 1.2,
        yPercent: -4,
      });

      const opening = gsap.timeline({
        defaults: { ease: "expo.out" },
        onComplete: () => {
          gsap.set(".opening-curtain", { display: "none" });
        },
      });

      opening
        .to(".opening-curtain span", {
          autoAlpha: 1,
          yPercent: 0,
          scaleY: 1,
          duration: 0.9,
        })
        .to(".opening-curtain span", {
          yPercent: -130,
          scaleY: 0.72,
          duration: 0.82,
          ease: "power4.inOut",
        }, "+=0.1")
        .to(".opening-curtain", {
          clipPath: "inset(0% 0% 100% 0%)",
          duration: 1.05,
          ease: "power4.inOut",
        }, "-=0.52")
        .to(".site-nav", {
          autoAlpha: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 1.0,
        }, "-=0.52")
        .to(".hero-video", {
          scale: 1,
          autoAlpha: 0.44,
          duration: 1.7,
        }, "-=1.0")
        .to(".hero .eyebrow", {
          autoAlpha: 1,
          x: 0,
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.0,
        }, "-=1.1")
        .to(".hero h1 > span", {
          autoAlpha: 1,
          yPercent: 0,
          scaleY: 1,
          rotateX: 0,
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.2,
          stagger: 0.16,
        }, "-=0.72")
        .to(".hero h1 i", {
          autoAlpha: 1,
          scale: 1,
          x: 0,
          duration: 0.9,
        }, "-=0.72")
        .to([".hero-subtitle", ".hero-copy", ".hero-actions", ".hero-index"], {
          autoAlpha: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 1.0,
          stagger: 0.1,
        }, "-=0.58")
        .to(".visual-core", {
          autoAlpha: 1,
          scale: 1,
          rotate: 0,
          y: 0,
          clipPath: "inset(0% 0% 0% 0%)",
          filter: "blur(0px)",
          duration: 1.35,
        }, "-=1.05")
        .to(".visual-showcase-image", {
          scale: 1,
          yPercent: 0,
          duration: 1.45,
        }, "<")
        .to([".visual-orbit", ".visual-wing", ".visual-chip"], {
          autoAlpha: 1,
          scale: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 1.1,
          stagger: 0.08,
        }, "-=0.96");

      gsap.utils.toArray(".section-block, .contact-page").forEach((section) => {
        const kicker = section.querySelector(".section-kicker");
        const headline = section.querySelector(".section-head h2, .about-content h2, .contact-inner h2");
        const intro = section.querySelectorAll(".section-head > p:not(.section-kicker), .about-content > p:not(.section-kicker), .contact-inner > p:not(.section-kicker)");
        const cards = getSectionCards(section);

        gsap.set(kicker, {
          autoAlpha: 0,
          x: -170,
          scaleX: 0.54,
          letterSpacing: "0.52em",
          clipPath: "inset(0% 100% 0% 0%)",
          transformOrigin: "0% 50%",
        });
        gsap.set(headline, {
          autoAlpha: 0,
          y: 96,
          scaleY: 0.72,
          rotateX: -12,
          clipPath: "inset(0% 0% 100% 0%)",
          transformOrigin: "0% 78%",
        });
        gsap.set(intro, {
          autoAlpha: 0,
          y: 44,
          filter: "blur(8px)",
        });
        gsap.set(cards, {
          autoAlpha: 0,
          y: 96,
          scale: 0.94,
          rotateX: -9,
          clipPath: "inset(12% 0% 0% 0%)",
          transformOrigin: "50% 80%",
          filter: "blur(8px)",
        });
        gsap.set(section.querySelectorAll(".project-visual, .portrait-photo-frame"), {
          clipPath: "inset(0% 0% 100% 0%)",
        });

        const sectionTimeline = gsap.timeline({
          defaults: { ease: "expo.out" },
          scrollTrigger: {
            trigger: section,
            start: "top 72%",
            once: true,
            fastScrollEnd: true,
          },
        });

        sectionTimeline
          .to(kicker, {
            autoAlpha: 1,
            x: 0,
            scaleX: 1,
            letterSpacing: "0.24em",
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.05,
          })
          .to(headline, {
            autoAlpha: 1,
            y: 0,
            scaleY: 1,
            rotateX: 0,
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.15,
          }, "-=0.68")
          .to(intro, {
            autoAlpha: 1,
            y: 0,
            filter: "blur(0px)",
            duration: 0.92,
            stagger: 0.08,
          }, "-=0.62")
          .to(section.querySelectorAll(".project-visual, .portrait-photo-frame"), {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.15,
            stagger: 0.08,
          }, "-=0.62")
          .to(cards, {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            rotateX: 0,
            clipPath: "inset(0% 0% 0% 0%)",
            filter: "blur(0px)",
            duration: 1.05,
            stagger: {
              each: 0.12,
              from: "start",
            },
          }, "-=0.82");
      });

      gsap.utils.toArray(".project-glow").forEach((card) => {
        gsap.fromTo(
          card,
          { "--media-parallax": "-18px" },
          {
            "--media-parallax": "18px",
            immediateRender: false,
            ease: "none",
            scrollTrigger: {
              trigger: card,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.15,
            },
          },
        );
      });

      gsap.utils.toArray(".portrait-photo, .visual-showcase-image, .visual-blur-layer").forEach((media) => {
        gsap.fromTo(
          media,
          { yPercent: -5 },
          {
            yPercent: 5,
            immediateRender: false,
            ease: "none",
            scrollTrigger: {
              trigger: media,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.2,
            },
          },
        );
      });

      ScrollTrigger.refresh();
    });

    return () => {
      document.body.classList.remove("motion-ready");
      ctx.revert();
    };
  }, []);
}