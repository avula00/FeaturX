"use client";

import * as React from "react";
import { CalendarCheck2, CheckSquare, Search, type LucideIcon } from "lucide-react";
import "./Approach.css";

interface ApproachStep {
  title: string;
  description: string;
  icon: LucideIcon;
  hasConnector: boolean;
}

const HEADING_WORDS = [
  { text: "Our", accent: false },
  { text: "Approach", accent: false },
  { text: "is", accent: false },
  { text: "Seamless", accent: true },
] as const;

const STEPS: ApproachStep[] = [
  {
    title: "Discovery & Strategy",
    description:
      "We learn your business, clarify your positioning, and map a founder-led strategy tailored to your audience.",
    icon: CalendarCheck2,
    hasConnector: true,
  },
  {
    title: "Design, Build & Market",
    description:
      "We craft your brand identity, engineer a high-converting website, and launch targeted growth campaigns.",
    icon: Search,
    hasConnector: true,
  },
  {
    title: "Launch & Scale",
    description:
      "Once live, we integrate AI workflows, track real performance data, and scale your brand with confidence.",
    icon: CheckSquare,
    hasConnector: false,
  },
];

export function Approach() {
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
      { threshold: 0.16 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="approach"
      aria-labelledby="approach-heading"
      className={`fx-approach${visible ? " is-visible" : ""}`}
    >
      <div className="fx-approach-frame">
        <div className="fx-approach-glow" aria-hidden="true" />

        <div className="fx-approach-header">
          <h2 id="approach-heading" className="fx-approach-title">
            {HEADING_WORDS.map((word, index) => (
              <React.Fragment key={word.text}>
                <span className="fx-app-word-mask">
                  <span
                    className={`fx-app-word${word.accent ? " fx-app-word-accent" : ""}`}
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

        <div className="fx-approach-steps">
          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div key={step.title} className="fx-approach-step">
                <div className="fx-step-top">
                  <div className="fx-step-icon-tile" aria-hidden="true">
                    <Icon className="h-6 w-6 stroke-[1.75]" />
                  </div>

                  {step.hasConnector && (
                    <svg
                      viewBox="0 0 180 40"
                      fill="none"
                      preserveAspectRatio="none"
                      className="fx-step-connector"
                      aria-hidden="true"
                    >
                      <path
                        d="M 4 12 Q 90 42 172 14"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeDasharray="5 5"
                        strokeLinecap="round"
                        className="fx-connector-path"
                      />
                      <path
                        d="M 165 9 L 174 14 L 168 22"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="fx-connector-head"
                      />
                    </svg>
                  )}
                </div>

                <h3 className="fx-step-title">{step.title}</h3>
                <p className="fx-step-desc">{step.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
