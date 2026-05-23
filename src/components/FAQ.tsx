"use client";

import GradientText from "@/components/GradientText";
import { useEffect, useRef, useState } from "react";

const faqItems = [
  {
    question: "Quels sont vos délais de livraison ?",
    answer:
      "Chaque miniature est livrée en 48h maximum après validation du brief. Pour les packs A/B Testing, les 3 variantes sont livrées en même temps.",
  },
  {
    question: "Comment se déroule une collaboration ?",
    answer:
      "Tu remplis le formulaire de brief, on analyse ta chaîne et ton positionnement, puis on crée ta miniature optimisée pour le clic. Tu reçois le résultat avec 3 titres optimisés.",
  },
  {
    question: "Quels formats de fichiers acceptez-vous ?",
    answer:
      "On livre en PNG haute résolution (1920×1080). Si tu as besoin d'un format spécifique, précise-le dans le brief.",
  },
  {
    question: "Combien de retouches sont incluses ?",
    answer:
      "Le pack Découverte inclut 1 retouche. Les packs A/B Testing et Abonnement incluent des retouches illimitées jusqu'à satisfaction complète.",
  },
  {
    question: "Pourquoi investir dans une miniature professionnelle ?",
    answer:
      "La miniature est le premier point de contact avec ton audience. Une miniature optimisée peut doubler ton CTR, ce qui signifie deux fois plus de vues sans produire plus de contenu.",
  },
] as const;

const styles = `
.faq {
  display: flex;
  justify-content: center;
  padding: var(--space-section) 0;
}

.faq__inner {
  width: 100%;
  max-width: 800px;
  padding-inline: clamp(1.5rem, 5vw, 4rem);
  opacity: 0;
  transform: translateY(20px);
  transition:
    opacity 0.8s cubic-bezier(0.25, 0, 0, 1),
    transform 0.8s cubic-bezier(0.25, 0, 0, 1);
}

.faq.is-visible .faq__inner {
  opacity: 1;
  transform: translateY(0);
}

@media (prefers-reduced-motion: reduce) {
  .faq__inner {
    opacity: 1;
    transform: none;
    transition: none;
  }
}

.faq__label {
  font-family: var(--font-body);
  font-size: var(--text-micro);
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #9333ea;
  text-align: center;
}

.faq__title {
  font-family: var(--font-display);
  font-size: clamp(2rem, 4vw, 3rem);
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 1.1;
  margin-top: 12px;
  margin-bottom: 48px;
  text-align: center;
  text-shadow:
    0 0 40px rgba(147, 51, 234, 0.3),
    0 0 80px rgba(147, 51, 234, 0.1);
}

.faq__title .text-content {
  font-family: inherit;
  font-size: inherit;
  font-weight: inherit;
  letter-spacing: inherit;
  line-height: inherit;
}

.faq__item {
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(147, 51, 234, 0.15);
  border-radius: 12px;
  padding: 20px 24px;
  margin-bottom: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.faq__item:hover {
  border-color: rgba(147, 51, 234, 0.3);
  background: rgba(255, 255, 255, 0.05);
}

.faq__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
}

.faq__question {
  font-family: var(--font-body);
  font-size: var(--text-body);
  color: var(--text-primary);
  font-weight: 500;
  text-align: left;
}

.faq__icon {
  color: var(--text-muted);
  font-size: 20px;
  line-height: 1;
  flex-shrink: 0;
  transition: transform 0.3s ease;
}

.faq__icon--open {
  transform: rotate(45deg);
}

.faq__answer {
  max-height: 0;
  overflow: hidden;
  transition: max-height 0.3s ease;
}

.faq__answer--open {
  max-height: 300px;
  margin-top: 16px;
}

.faq__answer-text {
  font-family: var(--font-body);
  font-size: var(--text-small);
  color: var(--text-secondary);
  line-height: 1.7;
}
`;

export function FAQ() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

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
        id="faq"
        ref={sectionRef}
        className={`faq${isVisible ? " is-visible" : ""}`}
        aria-labelledby="faq-title"
      >
        <div className="faq__inner">
          <p className="faq__label">FAQ</p>
          <h2 id="faq-title" className="faq__title">
            <GradientText
              colors={["#9333EA", "#F5F0EE", "#7C3AED", "#9333EA"]}
              animationSpeed={8}
              direction="horizontal"
            >
              Questions fréquentes
            </GradientText>
          </h2>
          <div className="faq__list">
            {faqItems.map((item, index) => {
              const isOpen = openIndex === index;
              return (
                <div
                  key={item.question}
                  className="faq__item"
                  role="button"
                  tabIndex={0}
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      setOpenIndex(isOpen ? null : index);
                    }
                  }}
                >
                  <div className="faq__header">
                    <p className="faq__question">{item.question}</p>
                    <span
                      className={`faq__icon${isOpen ? " faq__icon--open" : ""}`}
                      aria-hidden="true"
                    >
                      +
                    </span>
                  </div>
                  <div
                    className={`faq__answer${isOpen ? " faq__answer--open" : ""}`}
                  >
                    <p className="faq__answer-text">{item.answer}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
