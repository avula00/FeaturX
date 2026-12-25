"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Code2,
  Compass,
  Sparkles,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import "./Hero.css";

interface FloatingTag {
  label: string;
  icon: LucideIcon;
  positionClass: string;
}

const HEADLINE_WORDS = [
  { text: "Build", accent: false },
  { text: "Better.", accent: true },
  { text: "Market", accent: false },
  { text: "Smarter.", accent: true },
  { text: "Grow", accent: false },
  { text: "Faster.", accent: true },
] as const;

const FLOATING_TAGS: FloatingTag[] = [
  {
    label: "Brand Strategy",
    icon: Compass,
    positionClass: "fx-float-tl",
  },
  {
    label: "Website Development",
    icon: Code2,
    positionClass: "fx-float-tr",
  },
  {
    label: "Digital Marketing",
    icon: TrendingUp,
    positionClass: "fx-float-bl",
  },
  {
    label: "AI Solutions",
    icon: Sparkles,
    positionClass: "fx-float-br",
  },
];

export function Hero() {
  const sectionRef = React.useRef<HTMLElement>(null);

  React.useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
    let pointerFrame = 0;
    let scrollFrame = 0;

    const handlePointerMove = (event: PointerEvent) => {
      if (isCoarsePointer) return;
      const rect = section.getBoundingClientRect();
      const nx = (event.clientX - rect.left) / rect.width;
      const ny = (event.clientY - rect.top) / rect.height;
      const px = (nx - 0.5) * 2;
      const py = (ny - 0.5) * 2;

      cancelAnimationFrame(pointerFrame);
      pointerFrame = requestAnimationFrame(() => {
        section.style.setProperty("--px", px.toFixed(3));
        section.style.setProperty("--py", py.toFixed(3));
        section.style.setProperty("--cx", `${(nx * 100).toFixed(1)}%`);
        section.style.setProperty("--cy", `${(ny * 100).toFixed(1)}%`);
      });
    };

    const handlePointerLeave = () => {
      cancelAnimationFrame(pointerFrame);
      pointerFrame = requestAnimationFrame(() => {
        section.style.setProperty("--px", "0");
        section.style.setProperty("--py", "0");
      });
    };

    const handleScroll = () => {
      cancelAnimationFrame(scrollFrame);
      scrollFrame = requestAnimationFrame(() => {
        const rect = section.getBoundingClientRect();
        const progress = Math.min(
          1,
          Math.max(0, -rect.top / Math.max(1, rect.height * 0.75))
        );
        section.style.setProperty("--scroll-p", progress.toFixed(3));
      });
    };

    section.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    section.addEventListener("pointerleave", handlePointerLeave, {
      passive: true,
    });
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      cancelAnimationFrame(pointerFrame);
      cancelAnimationFrame(scrollFrame);
      section.removeEventListener("pointermove", handlePointerMove);
      section.removeEventListener("pointerleave", handlePointerLeave);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleMagneticMove = (event: React.MouseEvent<HTMLAnchorElement>) => {
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    const dx = ((event.clientX - rect.left) / rect.width - 0.5) * 14;
    const dy = ((event.clientY - rect.top) / rect.height - 0.5) * 10;
    el.style.setProperty("--mag-x", `${dx.toFixed(1)}px`);
    el.style.setProperty("--mag-y", `${dy.toFixed(1)}px`);
  };

  const handleMagneticLeave = (event: React.MouseEvent<HTMLAnchorElement>) => {
    const el = event.currentTarget;
    el.style.setProperty("--mag-x", "0px");
    el.style.setProperty("--mag-y", "0px");
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      aria-labelledby="hero-heading"
      className="fx-hero-section"
    >
      <div className="fx-hero-card">
        <div className="fx-hero-spotlight" aria-hidden="true" />
        <div className="fx-hero-orb fx-hero-orb-1" aria-hidden="true" />
        <div className="fx-hero-orb fx-hero-orb-2" aria-hidden="true" />

        <div className="fx-hero-arcs" aria-hidden="true">
          <div className="fx-hero-arc fx-hero-arc-1" />
          <div className="fx-hero-arc fx-hero-arc-2" />
          <div className="fx-hero-arc fx-hero-arc-3" />
        </div>

        <div className="fx-hero-container">
          <div className="fx-hero-top">
            <div className="fx-hero-badge">
              <span className="fx-hero-badge-dot" aria-hidden="true" />
              <span>WEB DEVELOPMENT × DIGITAL GROWTH</span>
            </div>

            <div className="fx-hero-title-wrap">
              <h1 id="hero-heading" className="fx-hero-title">
                {HEADLINE_WORDS.map((word, index) => (
                  <React.Fragment key={`${word.text}-${index}`}>
                    <span className="fx-word-mask">
                      <span
                        className={`fx-word${word.accent ? " fx-word-accent" : ""}`}
                        style={{ "--word-i": index } as React.CSSProperties}
                      >
                        {word.text}
                      </span>
                    </span>
                    {index < HEADLINE_WORDS.length - 1 ? " " : null}
                  </React.Fragment>
                ))}
              </h1>

              {FLOATING_TAGS.map((tag) => {
                const Icon = tag.icon;
                return (
                  <div
                    key={tag.label}
                    aria-hidden="true"
                    className={`fx-float-tag ${tag.positionClass}`}
                  >
                    <span className="fx-float-icon">
                      <Icon className="h-3.5 w-3.5" />
                    </span>
                    <span>{tag.label}</span>
                  </div>
                );
              })}
            </div>

            <p className="fx-hero-details">
              We create powerful digital experiences and marketing strategies
              that help businesses build their identity, attract the right
              audience and grow with confidence.
            </p>

            <div className="fx-hero-buttons">
              <Link
                href="#contact"
                onMouseMove={handleMagneticMove}
                onMouseLeave={handleMagneticLeave}
                className="fx-btn fx-btn-dark"
              >
                <span className="fx-btn-roll">
                  <span className="fx-btn-roll-text">Let&apos;s Build Together</span>
                  <span className="fx-btn-roll-text" aria-hidden="true">
                    Let&apos;s Build Together
                  </span>
                </span>
                <ArrowRight className="fx-btn-arrow h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                href="#projects"
                onMouseMove={handleMagneticMove}
                onMouseLeave={handleMagneticLeave}
                className="fx-btn fx-btn-accent"
              >
                <span className="fx-btn-roll">
                  <span className="fx-btn-roll-text">Explore Our Work</span>
                  <span className="fx-btn-roll-text" aria-hidden="true">
                    Explore Our Work
                  </span>
                </span>
              </Link>
            </div>

            <div className="fx-mobile-tags" aria-label="Core capabilities">
              {FLOATING_TAGS.map((tag) => {
                const Icon = tag.icon;
                return (
                  <div key={tag.label} className="fx-mobile-tag">
                    <span className="fx-float-icon" aria-hidden="true">
                      <Icon className="h-3 w-3" />
                    </span>
                    <span>{tag.label}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="fx-hero-transition">
            <p className="fx-hero-transition-text">
              Building stronger brands. Creating meaningful digital experiences.
            </p>
            <span className="fx-scroll-cue" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}
