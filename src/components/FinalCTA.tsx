"use client";

import { useEffect, useRef, useState } from "react";

const styles = `
.final-cta {
  display: flex;
  justify-content: center;
}

.final-cta__inner {
  width: 100%;
  max-width: 800px;
  padding: 96px 0 64px;
  padding-inline: clamp(1.5rem, 5vw, 4rem);
  text-align: center;
  opacity: 0;
  transform: translateY(20px);
  transition:
    opacity 0.8s cubic-bezier(0.25, 0, 0, 1),
    transform 0.8s cubic-bezier(0.25, 0, 0, 1);
}

.final-cta.is-visible .final-cta__inner {
  opacity: 1;
  transform: translateY(0);
}

@media (prefers-reduced-motion: reduce) {
  .final-cta__inner {
    opacity: 1;
    transform: none;
    transition: none;
  }
}

.final-cta__title {
  font-family: var(--font-display);
  font-size: clamp(2rem, 4vw, 3.5rem);
  color: var(--text-primary);
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 1.1;
}

.final-cta__subtitle {
  font-family: var(--font-body);
  color: var(--text-secondary);
  margin-top: 12px;
}

.final-cta__button {
  display: inline-block;
  margin-top: 32px;
  background: #9333ea;
  color: white;
  border: none;
  border-radius: 50px;
  padding: 16px 40px;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: var(--text-body);
  text-decoration: none;
  transition: transform 0.2s ease;
}

.final-cta__button:hover {
  transform: scale(1.05);
}
`;

export function FinalCTA() {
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
        className={`final-cta${isVisible ? " is-visible" : ""}`}
        aria-labelledby="final-cta-title"
      >
        <div className="final-cta__inner">
          <h2 id="final-cta-title" className="final-cta__title">
            Prêt à doubler ton CTR ?
          </h2>
          <p className="final-cta__subtitle">
            Une miniature qui convertit, livrée en 48h.
          </p>
          <a href="#contact" className="final-cta__button">
            Commander ma miniature →
          </a>
        </div>
      </section>
    </>
  );
}
