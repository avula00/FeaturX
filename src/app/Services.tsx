"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Code2,
  Compass,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import "./Services.css";

const HEADING_WORDS = [
  { text: "Solutions", accent: false },
  { text: "That", accent: false },
  { text: "Build", accent: false },
  { text: "Brands", accent: true },
  { text: "and", accent: false },
  { text: "Drive", accent: false },
  { text: "Growth", accent: true },
] as const;

export function Services() {
  const sectionRef = React.useRef<HTMLElement>(null);
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleCardMove = (event: React.MouseEvent<HTMLElement>) => {
    if (
      window.matchMedia("(pointer: coarse)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width;
    const ny = (event.clientY - rect.top) / rect.height;
    const tiltX = (0.5 - ny) * 4.5;
    const tiltY = (nx - 0.5) * 4.5;

    card.style.setProperty("--card-mx", `${(nx * 100).toFixed(1)}%`);
    card.style.setProperty("--card-my", `${(ny * 100).toFixed(1)}%`);
    card.style.setProperty("--tilt-x", `${tiltX.toFixed(2)}deg`);
    card.style.setProperty("--tilt-y", `${tiltY.toFixed(2)}deg`);
  };

  const handleCardLeave = (event: React.MouseEvent<HTMLElement>) => {
    const card = event.currentTarget;
    card.style.setProperty("--tilt-x", "0deg");
    card.style.setProperty("--tilt-y", "0deg");
  };

  return (
    <section
      ref={sectionRef}
      id="services"
      aria-labelledby="services-heading"
      className={`fx-services${visible ? " is-visible" : ""}`}
    >
      <div className="fx-services-bg-glow" aria-hidden="true" />

      <div className="fx-services-container">
        <div className="fx-services-header">
          <div>
            <div className="fx-services-kicker">
              <span className="fx-kicker-dot" aria-hidden="true" />
              <span>Digital Services</span>
            </div>
            <div className="fx-services-heading-wrap">
              <h2 id="services-heading" className="fx-services-heading">
                {HEADING_WORDS.map((word, index) => (
                  <React.Fragment key={word.text}>
                    <span className="fx-srv-word-mask">
                      <span
                        className={`fx-srv-word${word.accent ? " fx-services-heading-accent" : ""}`}
                        style={{ "--word-i": index } as React.CSSProperties}
                      >
                        {word.text}
                      </span>
                    </span>
                    {index < HEADING_WORDS.length - 1 ? " " : null}
                  </React.Fragment>
                ))}
              </h2>
            </div>
          </div>

          <p className="fx-services-subcopy">
            We build powerful websites, create distinctive brand identities, and
            deliver strategic digital marketing that helps businesses stand out,
            connect with customers, and grow.
          </p>
        </div>

        <div className="fx-bento-grid">
          {/* 01 — Web Design & Development */}
          <article
            id="web-development"
            onMouseMove={handleCardMove}
            onMouseLeave={handleCardLeave}
            className="fx-bento-card fx-bento-wide"
          >
            <div className="fx-bento-spotlight" aria-hidden="true" />

            <div className="fx-bento-top">
              <span className="fx-bento-index">
                <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                01 / WEB
              </span>
              <Link
                href="#contact"
                className="fx-bento-arrow-btn"
                aria-label="Start a web development project"
              >
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="fx-bento-visual">
              <Image
                src="/services/web-dev.jpg"
                alt="3D frosted-glass UI layers for Web Design and Development"
                fill
                sizes="(max-width: 768px) 100vw, 58vw"
                className="fx-bento-img"
              />
            </div>

            <div className="fx-bento-body">
              <h3 className="fx-bento-title">Web Design &amp; Development</h3>
              <p className="fx-bento-desc">
                Fast, tactile websites and landing pages built from scratch to
                turn first-time visitors into loyal clients.
              </p>
            </div>

            <div className="fx-bento-tags">
              <span className="fx-bento-tag">Custom UI/UX</span>
              <span className="fx-bento-tag">Next.js &amp; Motion</span>
              <span className="fx-bento-tag">CMS &amp; Backend</span>
              <span className="fx-bento-tag">99+ Speed</span>
            </div>
          </article>

          {/* 02 — Digital & Social Marketing */}
          <article
            id="digital-marketing"
            onMouseMove={handleCardMove}
            onMouseLeave={handleCardLeave}
            className="fx-bento-card fx-bento-narrow"
          >
            <div className="fx-bento-spotlight" aria-hidden="true" />

            <div className="fx-bento-top">
              <span className="fx-bento-index">
                <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
                02 / GROWTH
              </span>
              <Link
                href="#contact"
                className="fx-bento-arrow-btn"
                aria-label="Start a digital marketing campaign"
              >
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="fx-bento-visual">
              <Image
                src="/services/digital-marketing.jpg"
                alt="3D glass growth bars for Digital and Social Marketing"
                fill
                sizes="(max-width: 768px) 100vw, 42vw"
                className="fx-bento-img"
              />
            </div>

            <div className="fx-bento-body">
              <h3 className="fx-bento-title">Digital &amp; Social Marketing</h3>
              <p className="fx-bento-desc">
                Founder-led content, paid ads, and SEO systems that make you the
                voice of your industry.
              </p>
            </div>

            <div className="fx-bento-tags">
              <span className="fx-bento-tag">Paid Ads</span>
              <span className="fx-bento-tag">Personal Brand</span>
              <span className="fx-bento-tag">SEO</span>
            </div>
          </article>

          {/* 03 — Brand Identity & Strategy */}
          <article
            id="brand-strategy"
            onMouseMove={handleCardMove}
            onMouseLeave={handleCardLeave}
            className="fx-bento-card fx-bento-narrow"
          >
            <div className="fx-bento-spotlight" aria-hidden="true" />

            <div className="fx-bento-top">
              <span className="fx-bento-index">
                <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                03 / BRAND
              </span>
              <Link
                href="#contact"
                className="fx-bento-arrow-btn"
                aria-label="Start a brand strategy project"
              >
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="fx-bento-visual">
              <Image
                src="/services/brand-identity.jpg"
                alt="3D sculptural glass forms for Brand Identity and Strategy"
                fill
                sizes="(max-width: 768px) 100vw, 42vw"
                className="fx-bento-img"
              />
            </div>

            <div className="fx-bento-body">
              <h3 className="fx-bento-title">Brand Identity &amp; Strategy</h3>
              <p className="fx-bento-desc">
                Sharp positioning, visual systems, and creative direction built
                for instant recognition.
              </p>
            </div>

            <div className="fx-bento-tags">
              <span className="fx-bento-tag">Visual Identity</span>
              <span className="fx-bento-tag">Positioning</span>
              <span className="fx-bento-tag">Consulting</span>
            </div>
          </article>

          {/* 04 — AI Solutions & Automation */}
          <article
            id="ai-solutions"
            onMouseMove={handleCardMove}
            onMouseLeave={handleCardLeave}
            className="fx-bento-card fx-bento-wide"
          >
            <div className="fx-bento-spotlight" aria-hidden="true" />

            <div className="fx-bento-top">
              <span className="fx-bento-index">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                04 / AI LAB
              </span>
              <Link
                href="#contact"
                className="fx-bento-arrow-btn"
                aria-label="Explore AI solutions"
              >
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="fx-bento-visual">
              <Image
                src="/services/ai-solutions.jpg"
                alt="3D neural glass core for AI Solutions and Automation"
                fill
                sizes="(max-width: 768px) 100vw, 58vw"
                className="fx-bento-img"
              />
            </div>

            <div className="fx-bento-body">
              <h3 className="fx-bento-title">AI Solutions &amp; Automation</h3>
              <p className="fx-bento-desc">
                Custom AI agents, smart CRM pipelines, and workflow automation
                that run 24/7 while you focus on growth.
              </p>
            </div>

            <div className="fx-bento-tags">
              <span className="fx-bento-tag">AI Agents</span>
              <span className="fx-bento-tag">CRM Workflows</span>
              <span className="fx-bento-tag">Smart Support</span>
              <span className="fx-bento-tag">Ops Automation</span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
