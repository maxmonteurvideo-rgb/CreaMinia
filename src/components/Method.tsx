"use client";

import GradientText from "@/components/GradientText";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import BorderGlow from "@/components/BorderGlow";

const DEMO_IMAGE = `/images/thumbnails/${encodeURIComponent("DEFI 500REELS jours v5.jpg")}`;

const styles = `
.method {
  display: flex;
  justify-content: center;
  padding: var(--space-section) 0;
}

.method__inner {
  width: 100%;
  max-width: 1200px;
  padding-inline: clamp(1.5rem, 5vw, 4rem);
}

.method__banner,
.method__grid > * {
  opacity: 0;
  transform: translateY(20px);
  transition:
    opacity 0.8s cubic-bezier(0.25, 0, 0, 1),
    transform 0.8s cubic-bezier(0.25, 0, 0, 1);
}

.method.is-visible .method__banner,
.method.is-visible .method__grid > * {
  opacity: 1;
  transform: translateY(0);
}

.method.is-visible .method__grid > *:nth-child(1) {
  transition-delay: 0.2s;
}

.method.is-visible .method__grid > *:nth-child(2) {
  transition-delay: 0.35s;
}

.method.is-visible .method__grid > *:nth-child(3) {
  transition-delay: 0.5s;
}

@media (prefers-reduced-motion: reduce) {
  .method__banner,
  .method__grid > * {
    opacity: 1;
    transform: none;
    transition: none;
  }
}

.method__banner {
  position: relative;
  width: 100%;
  border-radius: 16px;
  overflow: hidden;
  background: var(--bg-elevated);
  transition: transform 0.3s ease, filter 0.3s ease;
  cursor: pointer;
}

.method__banner:hover,
.method.is-visible .method__banner:hover {
  transform: scale(1.01);
  filter: brightness(1.1);
}

.method__banner-turbulence {
  position: absolute;
  inset: 0;
  z-index: 0;
  width: 100%;
  height: 100%;
  opacity: 0.4;
  mix-blend-mode: soft-light;
  pointer-events: none;
}

.method__banner-gradient {
  position: absolute;
  inset: 0;
  z-index: 1;
  background: radial-gradient(
    ellipse at 30% 50%,
    rgba(107, 33, 168, 0.4) 0%,
    transparent 70%
  );
  pointer-events: none;
}

.method__banner-content {
  position: relative;
  z-index: 2;
  padding: 64px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.method__banner-title {
  font-family: var(--font-display);
  font-size: clamp(2rem, 4vw, 3.5rem);
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 1.1;
  text-shadow:
    0 0 40px rgba(147, 51, 234, 0.3),
    0 0 80px rgba(147, 51, 234, 0.1);
}

.method__banner-title .text-content {
  font-family: inherit;
  font-size: inherit;
  font-weight: inherit;
  letter-spacing: inherit;
  line-height: inherit;
}

.method__banner-subtitle {
  font-family: var(--font-body);
  font-size: var(--text-body);
  color: var(--text-primary);
  opacity: 0.7;
  margin-top: 12px;
}

.method__banner-cta {
  display: inline-block;
  margin: 24px auto 0;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: var(--text-body);
  color: #060000;
  background: #f5f0ee;
  border: none;
  border-radius: 50px;
  padding: 12px 28px;
  cursor: pointer;
  transition: filter 0.3s ease;
}

.method__banner-cta:hover {
  filter: brightness(1.08);
}

.method__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  margin-top: 48px;
}

.method-card {
  background: linear-gradient(180deg, #2A1840 0%, #1A1226 100%) !important;
  border-top: 1px solid rgba(147, 51, 234, 0.15) !important;
  border-left: 1px solid rgba(147, 51, 234, 0.08) !important;
  border-right: 1px solid rgba(147, 51, 234, 0.08) !important;
  border-bottom: 1px solid rgba(147, 51, 234, 0.05) !important;
  box-shadow: inset 0 1px 0 rgba(180, 120, 255, 0.08) !important;
  border-radius: 16px;
  transition: transform 0.3s ease, filter 0.3s ease;
  cursor: pointer;
}

.method-card:hover,
.method.is-visible .method-card:hover {
  transform: scale(1.03);
  filter: brightness(1.2);
  border-top-color: rgba(147, 51, 234, 0.22) !important;
  border-left-color: rgba(147, 51, 234, 0.12) !important;
  border-right-color: rgba(147, 51, 234, 0.12) !important;
  border-bottom-color: rgba(147, 51, 234, 0.08) !important;
}

.method-card-content {
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0;
}

.method-card__visual {
  padding: 24px;
  background: linear-gradient(
    180deg,
    rgba(107, 33, 168, 0.15) 0%,
    rgba(107, 33, 168, 0.04) 100%
  );
  border-bottom: 1px solid rgba(147, 51, 234, 0.15);
}

.method-card__visual-inner {
  position: relative;
  aspect-ratio: 16 / 10;
  border-radius: 8px;
  overflow: hidden;
  background: rgba(107, 33, 168, 0.06);
}

.method-card__body {
  padding: 28px 24px;
}

.method-upload-zone {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.method-upload-dropzone {
  width: 80%;
  height: 80%;
  border: 2px dashed rgba(147, 51, 234, 0.3);
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  text-align: center;
  padding: 16px;
}

.method-upload-icon {
  font-size: 24px;
  line-height: 1;
  color: var(--text-muted);
  font-weight: 300;
}

.method-upload-title {
  font-family: var(--font-body);
  font-size: 14px;
  color: var(--text-secondary);
}

.method-upload-formats {
  font-family: var(--font-body);
  font-size: 12px;
  color: var(--text-muted);
}

.method-upload-preview {
  position: absolute;
  bottom: 12px;
  right: 12px;
  width: 55%;
  transform: rotate(4deg);
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.4);
}

.method-upload-preview img {
  width: 100%;
  height: auto;
  display: block;
}

.method-dashboard {
  position: relative;
  width: 100%;
  height: 100%;
}

.method-dashboard__lines {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.method-badge {
  position: absolute;
  background: rgba(147, 51, 234, 0.2);
  border: 1px solid rgba(147, 51, 234, 0.4);
  border-radius: 20px;
  padding: 6px 16px;
  font-family: var(--font-body);
  font-size: 13px;
  font-weight: 600;
  color: var(--text-primary);
  white-space: nowrap;
}

.method-badge--muted {
  background: rgba(147, 51, 234, 0.15);
}

.method-badge--top-center {
  top: 12%;
  left: 50%;
  transform: translateX(-50%);
}

.method-badge--left {
  left: 8%;
  top: 55%;
  transform: translateY(-50%);
}

.method-badge--right {
  right: 8%;
  top: 40%;
  transform: translateY(-50%);
}

.method-badge--bottom-center {
  bottom: 12%;
  left: 50%;
  transform: translateX(-50%);
}

.method-delivery {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  box-sizing: border-box;
}

.method-delivery__frame {
  position: relative;
  width: 85%;
}

.method-delivery__frame img {
  width: 100%;
  height: auto;
  display: block;
  border-radius: 8px;
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.4);
}

.method-delivery__badge {
  position: absolute;
  bottom: 10px;
  left: 50%;
  transform: translateX(-50%);
  background: rgba(147, 51, 234, 0.3);
  border: 1px solid rgba(147, 51, 234, 0.4);
  border-radius: 8px;
  padding: 4px 12px;
  font-family: var(--font-body);
  font-size: 11px;
  color: var(--text-primary);
  white-space: nowrap;
}

.method-card__number {
  font-family: var(--font-display);
  font-size: var(--text-micro);
  color: #9333ea;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  margin-top: 0;
}

.method-card__heading {
  font-family: var(--font-display);
  font-size: var(--text-h3);
  color: var(--text-primary);
  margin-top: 8px;
  letter-spacing: -0.02em;
  line-height: 1.1;
}

.method-card__description {
  font-family: var(--font-body);
  font-size: var(--text-small);
  color: var(--text-secondary);
  margin-top: 8px;
  line-height: 1.6;
}

@media (max-width: 768px) {
  .method__banner-content {
    padding: 40px 32px;
  }

  .method__grid {
    grid-template-columns: 1fr;
  }
}
`;

const steps = [
  {
    number: "01",
    title: "Démarrage",
    description:
      "Analyse de ta niche, de tes codes visuels et de ton audience. On identifie ce qui fonctionne et ce qui manque.",
  },
  {
    number: "02",
    title: "Création",
    description:
      "Stratégie visuelle et définition du packaging. Structure du titre et conception de la miniature.",
  },
  {
    number: "03",
    title: "Livraison",
    description:
      "En moins de 48h, tu reçois ta miniature accompagnée de 3 titres optimisés. On reste disponible pour ajuster et optimiser les performances.",
  },
] as const;

function MethodIllustrationStart() {
  return (
    <div className="method-card__visual">
      <div className="method-card__visual-inner">
        <div className="method-upload-zone">
          <div className="method-upload-dropzone">
            <span className="method-upload-icon" aria-hidden="true">
              +
            </span>
            <p className="method-upload-title">Glisser &amp; Déposer</p>
            <p className="method-upload-formats">JPG, PNG ou PDF</p>
          </div>
          <div className="method-upload-preview">
            <Image
              src={DEMO_IMAGE}
              alt="Aperçu miniature"
              width={640}
              height={360}
              sizes="(max-width: 768px) 45vw, 20vw"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function MethodIllustrationCreation() {
  return (
    <div className="method-card__visual">
      <div className="method-card__visual-inner">
        <div className="method-dashboard">
        <svg
          className="method-dashboard__lines"
          viewBox="0 0 320 200"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <line
            x1="0"
            y1="180"
            x2="320"
            y2="20"
            stroke="rgba(147, 51, 234, 0.1)"
            strokeWidth="1"
          />
          <line
            x1="0"
            y1="120"
            x2="320"
            y2="60"
            stroke="rgba(147, 51, 234, 0.1)"
            strokeWidth="1"
          />
          <line
            x1="0"
            y1="60"
            x2="320"
            y2="140"
            stroke="rgba(147, 51, 234, 0.1)"
            strokeWidth="1"
          />
        </svg>
        <span className="method-badge method-badge--top-center">CTR x3.6</span>
        <span className="method-badge method-badge--muted method-badge--left">
          Impact
        </span>
        <span className="method-badge method-badge--muted method-badge--right">
          A/B Testing
        </span>
        <span className="method-badge method-badge--muted method-badge--bottom-center">
          Optimisé
        </span>
        </div>
      </div>
    </div>
  );
}

function MethodIllustrationDelivery() {
  return (
    <div className="method-card__visual">
      <div className="method-card__visual-inner">
        <div className="method-delivery">
        <div className="method-delivery__frame">
          <Image
            src={DEMO_IMAGE}
            alt="Miniature livrée"
            width={1920}
            height={1080}
            sizes="(max-width: 768px) 80vw, 25vw"
          />
          <span className="method-delivery__badge">1920 × 1080</span>
        </div>
      </div>
      </div>
    </div>
  );
}

const illustrations = [
  MethodIllustrationStart,
  MethodIllustrationCreation,
  MethodIllustrationDelivery,
] as const;

export function Method() {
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
        id="method"
        ref={sectionRef}
        className={`method${isVisible ? " is-visible" : ""}`}
        aria-labelledby="method-title"
      >
        <div className="method__inner">
          <div className="method__banner">
            <svg
              className="method__banner-turbulence"
              width="100%"
              height="100%"
              aria-hidden="true"
              preserveAspectRatio="none"
            >
              <filter id="method-turbulence">
                <feTurbulence
                  type="fractalNoise"
                  baseFrequency="0.65"
                  numOctaves={3}
                  stitchTiles="stitch"
                />
                <feColorMatrix
                  type="matrix"
                  values="0.5 0 0.5 0 0.12  0 0 0.35 0 0  0.4 0 0.8 0 0.18  0 0 0 0.8 0"
                />
              </filter>
              <rect width="100%" height="100%" filter="url(#method-turbulence)" />
            </svg>
            <div className="method__banner-gradient" aria-hidden="true" />
            <div className="method__banner-content">
              <h2 id="method-title" className="method__banner-title">
                <GradientText
                  colors={["#9333EA", "#F5F0EE", "#7C3AED", "#9333EA"]}
                  animationSpeed={6}
                  direction="horizontal"
                >
                  Notre méthode en 3 étapes
                </GradientText>
              </h2>
              <p className="method__banner-subtitle">
                Chaque étape est pensée pour pousser au clic.
              </p>
              <a className="method__banner-cta" href="#contact">
                Commander ma miniature →
              </a>
            </div>
          </div>
          <div className="method__grid">
            {steps.map((step, index) => {
              const Illustration = illustrations[index];
              return (
                <BorderGlow
                  key={step.number}
                  className="method-card"
                  glowColor="270 70 45"
                  backgroundColor="transparent"
                  borderRadius={16}
                  glowRadius={40}
                  glowIntensity={0.8}
                  coneSpread={25}
                  colors={["#6B21A8", "#9333EA", "#7C3AED"]}
                  fillOpacity={0.3}
                >
                  <div className="method-card-content">
                    <Illustration />
                    <div className="method-card__body">
                      <p className="method-card__number">{step.number}</p>
                      <h3 className="method-card__heading">{step.title}</h3>
                      <p className="method-card__description">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </BorderGlow>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
