"use client";

import * as React from "react";
import Link from "next/link";
import { CalendarPlus, CheckCircle2, Layers, Mail, PhoneCall } from "lucide-react";
import "./Pricing.css";

type BillingMode = "monthly" | "project";

const HEADING_WORDS = [
  { text: "Scalable", accent: false },
  { text: "plans", accent: false },
  { text: "for", accent: false },
  { text: "growing", accent: true },
  { text: "brands", accent: true },
] as const;

const PLANS: Record<
  BillingMode,
  { price: string; period: string; features: string[] }
> = {
  monthly: {
    price: "$2,500",
    period: "/ Monthly",
    features: [
      "Brand strategy & self-branding",
      "Custom UI/UX & web design",
      "Responsive Next.js development",
      "AI workflows & automation",
      "SEO-ready website setup",
      "Social & content marketing",
      "Ongoing conversion optimization",
      "Dedicated partner support",
    ],
  },
  project: {
    price: "$1,500",
    period: "/ Starting at",
    features: [
      "Brand positioning & identity",
      "Custom landing or multi-page site",
      "Responsive frontend & CMS",
      "Core SEO & speed optimization",
      "Launch-ready marketing assets",
      "Analytics & tracking setup",
      "Post-launch handoff & training",
      "Clear milestone delivery",
    ],
  },
};

const CALL_HIGHLIGHTS = [
  "Personalized brand & growth audit",
  "Flexible pricing recommendations",
  "Fast response and direct support",
  "Clear project timelines",
] as const;

export function Pricing() {
  const sectionRef = React.useRef<HTMLElement>(null);
  const [visible, setVisible] = React.useState(false);
  const [billing, setBilling] = React.useState<BillingMode>("monthly");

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
      { threshold: 0.14 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const activePlan = PLANS[billing];

  return (
    <section
      ref={sectionRef}
      id="pricing"
      aria-labelledby="pricing-heading"
      className={`fx-pricing${visible ? " is-visible" : ""}`}
    >
      <div className="fx-pricing-container">
        <div className="fx-pricing-topbar">
          <div className="fx-pricing-label-wrap">
            <p className="fx-pricing-label">Pricing</p>
            <div className="fx-pricing-dots" aria-hidden="true">
              <span className="fx-pricing-dot fx-pricing-dot-active" />
              <span className="fx-pricing-dot fx-pricing-dot-active" />
              <span className="fx-pricing-dot" />
              <span className="fx-pricing-dot" />
              <span className="fx-pricing-dot" />
            </div>
          </div>
          <p className="fx-pricing-count">( + 02 )</p>
        </div>

        <div className="fx-pricing-header">
          <h2 id="pricing-heading" className="fx-pricing-heading">
            {HEADING_WORDS.map((word, index) => (
              <React.Fragment key={word.text}>
                <span className="fx-prc-word-mask">
                  <span
                    className={`fx-prc-word${word.accent ? " fx-prc-word-accent" : ""}`}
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

        <div className="fx-pricing-grid">
          {/* Left Card: Plans with Monthly / Project Base Tabs */}
          <article className="fx-pricing-card fx-pricing-card-main">
            <div className="fx-pricing-card-top">
              <div className="fx-pricing-card-top-row">
                <div>
                  <span className="fx-pricing-icon-box" aria-hidden="true">
                    <Layers className="h-5 w-5" />
                  </span>
                </div>

                <div
                  role="tablist"
                  aria-label="Pricing billing mode"
                  className="fx-pricing-tabs"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={billing === "monthly"}
                    onClick={() => setBilling("monthly")}
                    className={`fx-pricing-tab${billing === "monthly" ? " is-active" : ""}`}
                  >
                    Monthly
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={billing === "project"}
                    onClick={() => setBilling("project")}
                    className={`fx-pricing-tab${billing === "project" ? " is-active" : ""}`}
                  >
                    Project base
                  </button>
                </div>
              </div>

              <div>
                <h3 className="fx-pricing-title">Get started fast</h3>
                <p className="fx-pricing-desc">
                  Everything you need to build, launch, and grow your brand with
                  one expert team.
                </p>
              </div>

              <div className="fx-price-box">
                <p className="fx-price-amount">{activePlan.price}</p>
                <p className="fx-price-period">{activePlan.period}</p>
              </div>

              <ul className="fx-pricing-features-grid">
                {activePlan.features.map((feature) => (
                  <li key={feature} className="fx-pricing-feature">
                    <CheckCircle2
                      className="fx-pricing-check h-4 w-4"
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              href="#contact"
              className="fx-pricing-cta fx-pricing-cta-primary"
            >
              <span>START A PROJECT</span>
              <CalendarPlus className="h-4 w-4" aria-hidden="true" />
            </Link>
          </article>

          {/* Right Card: Discovery Call */}
          <article className="fx-pricing-card fx-pricing-card-side">
            <div className="fx-pricing-card-top">
              <h3 className="fx-pricing-title">Schedule a discovery call</h3>

              <div className="fx-advisor-box">
                <div className="fx-advisor-profile">
                  <span className="fx-advisor-avatar" aria-hidden="true">
                    FX
                  </span>
                  <div>
                    <p className="fx-advisor-name">FEATURX Studio</p>
                    <p className="fx-advisor-role">Web &amp; Growth Partner</p>
                  </div>
                </div>

                <div className="fx-availability">
                  <span className="fx-availability-dot" aria-hidden="true" />
                  <span>Available now</span>
                </div>
              </div>

              <ul className="fx-pricing-features-single">
                {CALL_HIGHLIGHTS.map((item) => (
                  <li key={item} className="fx-pricing-feature">
                    <CheckCircle2
                      className="fx-pricing-check h-4 w-4"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="fx-pricing-card-top">
              <Link
                href="#contact"
                className="fx-pricing-cta fx-pricing-cta-dark"
              >
                <span>Book a call</span>
                <PhoneCall className="h-4 w-4" aria-hidden="true" />
              </Link>

              <div className="fx-pricing-email-row">
                <span className="fx-pricing-mail-icon" aria-hidden="true">
                  <Mail className="h-4 w-4" />
                </span>
                <div>
                  <p className="fx-pricing-email-label">Do you prefer email?</p>
                  <a
                    href="mailto:hello@featurx.com"
                    className="fx-pricing-email-link"
                  >
                    hello@featurx.com
                  </a>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
