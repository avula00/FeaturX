"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";
import "./Faq.css";

interface FaqItem {
  question: string;
  answer: string;
}

const HEADING_WORDS = [
  { text: "Frequently", accent: false },
  { text: "Asked", accent: false },
  { text: "Questions", accent: true },
] as const;

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "How long does it take to design and launch a website?",
    answer:
      "Most custom websites launch within 3 to 5 weeks depending on scope. We move quickly in structured milestones—strategy, UI/UX design, Next.js build, and optimization—so you see steady progress from week one.",
  },
  {
    question: "What makes FEATURX different from a typical agency?",
    answer:
      "We don't just deliver a static site or run generic ads. We combine high-craft web engineering with founder-led self-branding and AI automation so your business builds real authority and sustainable inbound growth.",
  },
  {
    question: "How do you help business owners build their personal brand?",
    answer:
      "We clarify your positioning, shape your narrative, and build social + content systems around your voice—turning you into the trusted face of your company rather than relying purely on paid promotions.",
  },
  {
    question: "Do you offer both one-time projects and ongoing monthly growth?",
    answer:
      "Yes. You can start with a project-based build for a new website or brand identity, or partner with us monthly for continuous design, marketing campaigns, SEO, and conversion optimization.",
  },
  {
    question: "Can you integrate AI automation into our existing workflows?",
    answer:
      "Absolutely. We build custom AI agents, smart lead-capture pipelines, CRM automations, and content workflows tailored to your tools—saving your team hours every week without adding complexity.",
  },
  {
    question: "How do we get started with FEATURX?",
    answer:
      "Book a short discovery call or send us a message with your goals. We'll audit your current digital presence, recommend the right plan, and map out a clear timeline to launch.",
  },
];

export function Faq() {
  const sectionRef = React.useRef<HTMLElement>(null);
  const [visible, setVisible] = React.useState(false);
  const [openIndex, setOpenIndex] = React.useState<number | null>(0);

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

  const toggleItem = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      ref={sectionRef}
      id="faq"
      aria-labelledby="faq-heading"
      className={`fx-faq${visible ? " is-visible" : ""}`}
    >
      <div className="fx-faq-container">
        <div className="fx-faq-flex">
          <div className="fx-faq-left">
            <div className="fx-faq-badge">FAQ</div>
            <div className="fx-faq-title-wrap">
              <h2 id="faq-heading" className="fx-faq-heading">
                {HEADING_WORDS.map((word, index) => (
                  <React.Fragment key={word.text}>
                    <span className="fx-faq-word-mask">
                      <span
                        className={`fx-faq-word${word.accent ? " fx-faq-word-accent" : ""}`}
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
            <p className="fx-faq-subtext">
              Clear answers about how we design, market, and scale modern
              brands with confidence.
            </p>
            <Link href="#contact" className="fx-faq-cta">
              <span>Ask a Question</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="fx-faq-right">
            {FAQ_ITEMS.map((item, index) => {
              const isOpen = openIndex === index;
              const panelId = `faq-panel-${index}`;
              return (
                <div
                  key={item.question}
                  className={`fx-faq-card${isOpen ? " is-open" : ""}`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(index)}
                    className="fx-faq-trigger"
                  >
                    <span className="fx-faq-question">{item.question}</span>
                    <Plus className="fx-faq-plus" aria-hidden="true" />
                  </button>

                  <div id={panelId} className="fx-faq-answer-grid">
                    <div className="fx-faq-answer-inner">
                      <p className="fx-faq-answer">{item.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
