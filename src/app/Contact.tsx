"use client";

import * as React from "react";
import { Mail, MessageCircle, Send } from "lucide-react";
import { toast } from "sonner";
import "./Contact.css";

const HEADING_WORDS = [
  { text: "Let’s", accent: false },
  { text: "start", accent: false },
  { text: "the", accent: true },
  { text: "conversation", accent: true },
] as const;

export function Contact() {
  const sectionRef = React.useRef<HTMLElement>(null);
  const [visible, setVisible] = React.useState(false);
  const [submitted, setSubmitted] = React.useState(false);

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

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    toast.success("Thanks for reaching out! We'll get back to you within 24 hours.");
    event.currentTarget.reset();
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      aria-labelledby="contact-heading"
      className={`fx-contact${visible ? " is-visible" : ""}`}
    >
      <div className="fx-contact-container">
        <div className="fx-contact-topbar">
          <div className="fx-contact-label-wrap">
            <p className="fx-contact-label">Get in touch</p>
            <div className="fx-contact-dots" aria-hidden="true">
              <span className="fx-contact-dot fx-contact-dot-active" />
              <span className="fx-contact-dot fx-contact-dot-active" />
              <span className="fx-contact-dot" />
              <span className="fx-contact-dot" />
              <span className="fx-contact-dot" />
            </div>
          </div>
          <p className="fx-contact-count">( + 05 )</p>
        </div>

        <div className="fx-contact-split">
          {/* Left Panel: Direct Contact Info */}
          <div className="fx-contact-left">
            <div className="fx-contact-item">
              <span className="fx-contact-icon-tile" aria-hidden="true">
                <Mail className="h-6 w-6" />
              </span>
              <div>
                <p className="fx-contact-info-title">Project inquiry</p>
                <a
                  href="mailto:hello@featurx.com"
                  className="fx-contact-info-link"
                >
                  hello@featurx.com
                </a>
              </div>
            </div>

            <div className="fx-contact-divider" aria-hidden="true" />

            <div className="fx-contact-item">
              <span className="fx-contact-icon-tile" aria-hidden="true">
                <MessageCircle className="h-6 w-6" />
              </span>
              <div>
                <p className="fx-contact-info-title">WhatsApp</p>
                <a
                  href="tel:+10986770120"
                  className="fx-contact-info-link"
                >
                  +1 098 677 0120
                </a>
              </div>
            </div>
          </div>

          {/* Right Panel: Work Enquiry Form */}
          <div className="fx-contact-form-panel">
            <div className="fx-contact-heading-wrap">
              <h2 id="contact-heading" className="fx-contact-heading">
                {HEADING_WORDS.map((word, index) => (
                  <React.Fragment key={word.text}>
                    <span className="fx-cnt-word-mask">
                      <span
                        className={`fx-cnt-word${word.accent ? " fx-cnt-word-accent" : ""}`}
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

            <form onSubmit={handleSubmit} className="fx-form">
              <div className="fx-input-grid">
                <div className="fx-field">
                  <label htmlFor="contact-name" className="fx-field-label">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    placeholder="Alex Morgan"
                    className="fx-input"
                  />
                </div>

                <div className="fx-field">
                  <label htmlFor="contact-email" className="fx-field-label">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    placeholder="info@yourmail.com"
                    className="fx-input"
                  />
                </div>

                <div className="fx-field">
                  <label htmlFor="contact-service" className="fx-field-label">
                    Services you need
                  </label>
                  <select
                    id="contact-service"
                    name="service"
                    defaultValue=""
                    required
                    className="fx-select"
                  >
                    <option value="" disabled>
                      Select one...
                    </option>
                    <option value="web-development">
                      Web Design &amp; Development
                    </option>
                    <option value="digital-marketing">
                      Digital &amp; Social Marketing
                    </option>
                    <option value="brand-strategy">
                      Brand Identity &amp; Strategy
                    </option>
                    <option value="ai-solutions">
                      AI Solutions &amp; Automation
                    </option>
                    <option value="full-growth">
                      Full Growth Partnership
                    </option>
                  </select>
                </div>

                <div className="fx-field">
                  <label htmlFor="contact-budget" className="fx-field-label">
                    Budget
                  </label>
                  <select
                    id="contact-budget"
                    name="budget"
                    defaultValue=""
                    required
                    className="fx-select"
                  >
                    <option value="" disabled>
                      Select budget...
                    </option>
                    <option value="1500-3000">$1,500 – $3,000</option>
                    <option value="3000-7500">$3,000 – $7,500</option>
                    <option value="7500+">$7,500+</option>
                    <option value="monthly">$2,500 / Monthly</option>
                  </select>
                </div>
              </div>

              <div className="fx-field">
                <label htmlFor="contact-message" className="fx-field-label">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  placeholder="Write your note..."
                  className="fx-textarea"
                />
              </div>

              <button type="submit" className="fx-submit-btn">
                <span>Send Message</span>
                <Send className="h-4 w-4" aria-hidden="true" />
              </button>

              {submitted && (
                <div role="status" className="fx-form-success">
                  Thank you! Your work enquiry has been received. We&apos;ll
                  reply within one business day.
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
