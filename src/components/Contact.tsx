"use client";

import GradientText from "@/components/GradientText";
import { useEffect, useRef, useState } from "react";

const styles = `
.contact {
  display: flex;
  justify-content: center;
  padding: var(--space-section) 0;
}

.contact__inner {
  width: 100%;
  max-width: 700px;
  padding-inline: clamp(1.5rem, 5vw, 4rem);
  opacity: 0;
  transform: translateY(20px);
  transition:
    opacity 0.8s cubic-bezier(0.25, 0, 0, 1),
    transform 0.8s cubic-bezier(0.25, 0, 0, 1);
}

.contact.is-visible .contact__inner {
  opacity: 1;
  transform: translateY(0);
}

@media (prefers-reduced-motion: reduce) {
  .contact__inner {
    opacity: 1;
    transform: none;
    transition: none;
  }
}

.contact__header {
  text-align: center;
}

.contact__label {
  font-family: var(--font-body);
  font-size: var(--text-micro);
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #9333ea;
}

.contact__title {
  font-family: var(--font-display);
  font-size: clamp(2rem, 4vw, 3rem);
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 1.1;
  margin-top: 12px;
  text-shadow:
    0 0 40px rgba(147, 51, 234, 0.3),
    0 0 80px rgba(147, 51, 234, 0.1);
}

.contact__title .text-content {
  font-family: inherit;
  font-size: inherit;
  font-weight: inherit;
  letter-spacing: inherit;
  line-height: inherit;
}

.contact__subtitle {
  font-family: var(--font-body);
  color: var(--text-secondary);
  margin-top: 12px;
  margin-bottom: 48px;
}

.contact__form-wrapper {
  background: linear-gradient(180deg, #1a1230 0%, #110b1a 100%);
  border: 1px solid rgba(147, 51, 234, 0.2);
  border-radius: 16px;
  padding: 40px;
  margin: 0 auto;
  text-align: left;
}

.contact__field {
  margin-bottom: 24px;
}

.contact__field-label {
  font-family: var(--font-body);
  font-size: var(--text-small);
  color: var(--text-primary);
  font-weight: 500;
}

.contact__required {
  color: #9333ea;
}

.contact__input,
.contact__textarea {
  display: block;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(147, 51, 234, 0.2);
  border-radius: 10px;
  padding: 14px 18px;
  color: var(--text-primary);
  font-family: var(--font-body);
  font-size: var(--text-body);
  width: 100%;
  margin-top: 8px;
  transition: border-color 0.3s ease;
}

.contact__textarea {
  resize: vertical;
  min-height: 120px;
}

.contact__input:focus,
.contact__textarea:focus {
  border-color: rgba(147, 51, 234, 0.5);
  outline: none;
}

.contact__submit-row {
  display: flex;
  justify-content: flex-end;
}

.contact__submit {
  background: #9333ea;
  color: #ffffff;
  border: none;
  border-radius: 50px;
  padding: 14px 36px;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: var(--text-body);
  cursor: pointer;
  transition: transform 0.2s ease;
}

.contact__submit:hover {
  transform: scale(1.05);
}
`;

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <style>{styles}</style>
      <section
        ref={sectionRef}
        id="contact"
        className={`contact${isVisible ? " is-visible" : ""}`}
        aria-labelledby="contact-title"
      >
        <div className="contact__inner">
          <div className="contact__header">
            <p className="contact__label">Contact</p>
            <h2 id="contact-title" className="contact__title">
              <GradientText
                colors={["#9333EA", "#F5F0EE", "#7C3AED", "#9333EA"]}
                animationSpeed={8}
                direction="horizontal"
              >
                Commander ma miniature
              </GradientText>
            </h2>
            <p className="contact__subtitle">
              Décris ton projet en quelques clics. Je reviens vers toi sous 24h.
            </p>
          </div>
          <div className="contact__form-wrapper">
            <form
              action="mailto:max.monteur.video@gmail.com"
              method="POST"
              encType="text/plain"
            >
              <div className="contact__field">
                <label className="contact__field-label" htmlFor="contact-name">
                  Nom <span className="contact__required">*</span>
                </label>
                <input
                  id="contact-name"
                  className="contact__input"
                  type="text"
                  name="Nom"
                  required
                />
              </div>
              <div className="contact__field">
                <label className="contact__field-label" htmlFor="contact-email">
                  Email <span className="contact__required">*</span>
                </label>
                <input
                  id="contact-email"
                  className="contact__input"
                  type="email"
                  name="Email"
                  required
                />
              </div>
              <div className="contact__field">
                <label className="contact__field-label" htmlFor="contact-url">
                  URL de ta chaîne / marque
                </label>
                <input
                  id="contact-url"
                  className="contact__input"
                  type="url"
                  name="URL"
                />
              </div>
              <div className="contact__field">
                <label
                  className="contact__field-label"
                  htmlFor="contact-message"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  className="contact__textarea"
                  name="Message"
                  rows={4}
                  placeholder="Décris ton projet..."
                />
              </div>
              <div className="contact__submit-row">
                <button type="submit" className="contact__submit">
                  Envoyer →
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
