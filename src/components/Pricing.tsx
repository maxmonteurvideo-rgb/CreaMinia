"use client";

import GradientText from "@/components/GradientText";
import { useEffect, useRef, useState } from "react";

const styles = `
.pricing {
  display: flex;
  justify-content: center;
  padding: var(--space-section) 0;
}

.pricing__inner {
  width: 100%;
  max-width: 1200px;
  padding-inline: clamp(1.5rem, 5vw, 4rem);
}

.fade-title {
  opacity: 0;
  transform: translateY(20px);
  transition:
    opacity 0.8s cubic-bezier(0.25, 0, 0, 1),
    transform 0.8s cubic-bezier(0.25, 0, 0, 1);
}

.fade-title.is-visible {
  opacity: 1;
  transform: translateY(0);
}

.pricing__subtitle,
.pricing__grid > * {
  opacity: 0;
  transform: translateY(20px);
  transition:
    opacity 0.8s cubic-bezier(0.25, 0, 0, 1),
    transform 0.8s cubic-bezier(0.25, 0, 0, 1);
}

.pricing.is-visible .pricing__subtitle,
.pricing.is-visible .pricing__grid > * {
  opacity: 1;
  transform: translateY(0);
}

.pricing.is-visible .pricing__subtitle {
  transition-delay: 0.15s;
}

.pricing.is-visible .pricing__grid > *:nth-child(1) {
  transition-delay: 0.3s;
}

.pricing.is-visible .pricing__grid > *:nth-child(2) {
  transition-delay: 0.45s;
}

.pricing.is-visible .pricing__grid > *:nth-child(3) {
  transition-delay: 0.6s;
}

@media (prefers-reduced-motion: reduce) {
  .fade-title,
  .pricing__subtitle,
  .pricing__grid > * {
    opacity: 1;
    transform: none;
    transition: none;
  }
}

.pricing__title {
  font-family: var(--font-display);
  font-size: clamp(2rem, 4vw, 3.5rem);
  font-weight: 700;
  text-align: center;
  letter-spacing: -0.02em;
  line-height: 1.1;
  text-shadow:
    0 0 40px rgba(147, 51, 234, 0.3),
    0 0 80px rgba(147, 51, 234, 0.1);
}

.pricing__title .text-content {
  font-family: inherit;
  font-size: inherit;
  font-weight: inherit;
  letter-spacing: inherit;
  line-height: inherit;
}

.pricing__subtitle {
  font-family: var(--font-body);
  font-size: var(--text-body);
  color: var(--text-secondary);
  text-align: center;
  margin-top: 12px;
  margin-bottom: 64px;
}

.pricing__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  align-items: stretch;
}

.pricing-card-wrapper {
  display: flex;
  flex-direction: column;
  height: 100%;
  transition: transform 0.3s ease, filter 0.3s ease;
  cursor: pointer;
}

.pricing-card-wrapper:hover,
.pricing.is-visible .pricing-card-wrapper:hover {
  transform: scale(1.03);
  filter: brightness(1.15);
}

.pricing-card-wrapper:hover .pricing-card {
  border-top-color: rgba(147, 51, 234, 0.22);
  border-left-color: rgba(147, 51, 234, 0.12);
  border-right-color: rgba(147, 51, 234, 0.12);
  border-bottom-color: rgba(147, 51, 234, 0.08);
}

.pricing-card-wrapper:hover .pricing-card-popular {
  border-top-color: rgba(147, 51, 234, 0.28);
  border-left-color: rgba(147, 51, 234, 0.14);
  border-right-color: rgba(147, 51, 234, 0.14);
  border-bottom-color: rgba(147, 51, 234, 0.1);
}

.pricing-card-wrapper--popular {
  margin-top: -20px;
}

.pricing-card__badge {
  background: #7c3aed;
  color: #ffffff;
  border-radius: 12px 12px 0 0;
  padding: 10px 24px;
  font-family: var(--font-body);
  font-size: 14px;
  font-weight: 600;
  text-align: center;
  width: 100%;
}

.pricing-card {
  flex: 1;
  display: flex;
  flex-direction: column;
  background: linear-gradient(180deg, #2A1840 0%, #1A1226 100%) !important;
  border-top: 1px solid rgba(147, 51, 234, 0.15) !important;
  border-left: 1px solid rgba(147, 51, 234, 0.08) !important;
  border-right: 1px solid rgba(147, 51, 234, 0.08) !important;
  border-bottom: 1px solid rgba(147, 51, 234, 0.05) !important;
  box-shadow: inset 0 1px 0 rgba(180, 120, 255, 0.08) !important;
  border-radius: 16px;
  padding: 40px 32px;
  transition: border-color 0.3s ease;
}

.pricing-card-popular {
  background: linear-gradient(180deg, #4A2080 0%, #2A1840 30%, #1A1226 100%) !important;
  border-top: 1px solid rgba(147, 51, 234, 0.2);
  border-left: 1px solid rgba(147, 51, 234, 0.1);
  border-right: 1px solid rgba(147, 51, 234, 0.1);
  border-bottom: 1px solid rgba(147, 51, 234, 0.06);
  box-shadow:
    inset 0 1px 0 rgba(180, 120, 255, 0.15),
    0 0 80px rgba(147, 51, 234, 0.15);
  border-radius: 0 0 16px 16px;
}

.pricing-card__name {
  font-family: var(--font-display);
  font-size: var(--text-h3);
  color: var(--text-primary);
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 1.1;
}

.pricing-card__description {
  font-family: var(--font-body);
  font-size: var(--text-small);
  color: var(--text-secondary);
  margin-top: 4px;
}

.pricing-card__price {
  font-family: var(--font-display);
  font-size: clamp(2rem, 4vw, 3rem);
  color: var(--text-primary);
  font-weight: 700;
  margin-top: 20px;
  letter-spacing: -0.02em;
  line-height: 1;
}

.pricing-card__cta {
  display: block;
  width: 100%;
  margin-top: 24px;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: var(--text-body);
  border-radius: 50px;
  padding: 12px 0;
  cursor: pointer;
  text-align: center;
  transition: all 0.2s ease;
}

.pricing-card__cta--outline {
  color: var(--text-primary);
  background: transparent;
  border: 1px solid var(--text-primary);
}

.pricing-card__cta--outline:hover {
  background: var(--text-primary);
  color: var(--bg-primary);
}

.pricing-card__cta--filled {
  color: #060000;
  background: #f5f0ee;
  border: none;
}

.pricing-card__cta--filled:hover {
  filter: brightness(0.95);
}

.pricing-card__divider {
  border-top: 1px dashed rgba(147, 51, 234, 0.2);
  margin: 28px 0;
}

.pricing-card__includes-title {
  font-family: var(--font-body);
  font-size: var(--text-small);
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 16px;
}

.pricing-card__includes {
  list-style: none;
  padding: 0;
  margin: 0;
  flex: 1;
}

.pricing-card__includes li {
  display: flex;
  align-items: center;
  gap: 10px;
  font-family: var(--font-body);
  font-size: var(--text-small);
  color: var(--text-secondary);
  margin: 10px 0;
}

.pricing-card__check {
  color: #34d399;
  flex-shrink: 0;
  font-weight: 700;
}

@media (max-width: 768px) {
  .pricing__grid {
    grid-template-columns: 1fr;
  }

  .pricing-card-wrapper--popular {
    margin-top: 0;
  }
}
`;

const plans = [
  {
    name: "Découverte",
    description: "1 miniature",
    price: "59€",
    cta: "Commencer →",
    ctaFilled: false,
    includes: [
      "1 miniature",
      "3 titres optimisés",
      "Livraison en 48h",
      "1 retouche incluse",
    ],
    popular: false,
  },
  {
    name: "A/B Testing",
    description: "3 miniatures pour une même vidéo",
    price: "159€",
    cta: "Commencer →",
    ctaFilled: true,
    includes: [
      "3 miniatures",
      "3 titres optimisés pour la vidéo",
      "Livraison en 48h",
      "Retouches illimitées",
      "Support WhatsApp 7j/7",
    ],
    popular: true,
  },
  {
    name: "Abonnement",
    description: "Miniatures en continu",
    price: "Sur devis",
    cta: "Nous contacter →",
    ctaFilled: false,
    includes: [
      "Miniatures illimitées",
      "3 titres optimisés par vidéo",
      "Livraison en 48h",
      "Retouches illimitées",
      "Support WhatsApp 7j/7",
      "Account manager dédié",
    ],
    popular: false,
  },
] as const;

export function Pricing() {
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
        id="pricing"
        ref={sectionRef}
        className={`pricing${isVisible ? " is-visible" : ""}`}
        aria-labelledby="pricing-title"
      >
        <div className="pricing__inner">
          <h2
            id="pricing-title"
            className={`pricing__title fade-title${isVisible ? " is-visible" : ""}`}
          >
            <GradientText
              colors={["#9333EA", "#F5F0EE", "#7C3AED", "#9333EA"]}
              animationSpeed={7}
              direction="horizontal"
            >
              Nos offres incontournables
            </GradientText>
          </h2>
          <p className="pricing__subtitle">
            Tu choisis. On livre. Ton CTR décolle.
          </p>
          <div className="pricing__grid">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`pricing-card-wrapper${plan.popular ? " pricing-card-wrapper--popular" : ""}`}
              >
                {plan.popular && (
                  <div className="pricing-card__badge">
                    Offre la plus populaire
                  </div>
                )}
                <article
                  className={`pricing-card${plan.popular ? " pricing-card-popular" : ""}`}
                >
                  <h3 className="pricing-card__name">{plan.name}</h3>
                  <p className="pricing-card__description">{plan.description}</p>
                  <p className="pricing-card__price">{plan.price}</p>
                  <a
                    className={`pricing-card__cta${plan.ctaFilled ? " pricing-card__cta--filled" : " pricing-card__cta--outline"}`}
                    href="#contact"
                  >
                    {plan.cta}
                  </a>
                  <div className="pricing-card__divider" />
                  <p className="pricing-card__includes-title">Inclus :</p>
                  <ul className="pricing-card__includes">
                    {plan.includes.map((item) => (
                      <li key={item}>
                        <span className="pricing-card__check" aria-hidden="true">
                          ✓
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
