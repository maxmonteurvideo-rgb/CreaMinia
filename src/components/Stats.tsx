"use client";

import { useEffect, useRef, useState } from "react";
import BorderGlow from "@/components/BorderGlow";

const styles = `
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

@media (prefers-reduced-motion: reduce) {
  .fade-title {
    opacity: 1;
    transform: none;
    transition: none;
  }
}

.stats {
  padding: 48px 0 48px;
  display: flex;
  justify-content: center;
}

.stats__grid {
  width: 100%;
  max-width: 1000px;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 40px;
  padding-inline: clamp(1.5rem, 5vw, 4rem);
}

.stat-card {
  border-top: 1px solid rgba(255, 255, 255, 0.12) !important;
  border-left: 1px solid rgba(255, 255, 255, 0.06) !important;
  border-right: 1px solid rgba(255, 255, 255, 0.06) !important;
  border-bottom: 1px solid rgba(255, 255, 255, 0.03) !important;
  box-shadow:
    0 0 60px rgba(107, 33, 168, 0.12),
    0 0 120px rgba(107, 33, 168, 0.06);
  transition: transform 0.3s ease, filter 0.3s ease;
  cursor: pointer;
}

.stat-card:hover {
  transform: scale(1.03);
  filter: brightness(1.15);
  border-top-color: rgba(255, 255, 255, 0.16) !important;
  border-left-color: rgba(255, 255, 255, 0.09) !important;
  border-right-color: rgba(255, 255, 255, 0.09) !important;
  border-bottom-color: rgba(255, 255, 255, 0.05) !important;
  box-shadow:
    0 0 80px rgba(147, 51, 234, 0.18),
    0 0 140px rgba(107, 33, 168, 0.08);
}

.stat-card-content {
  padding: 72px 56px;
  min-height: 260px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.stat-number {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: clamp(3.5rem, 7vw, 5.5rem);
  color: #ffffff;
  text-shadow: 0 0 20px rgba(255, 255, 255, 0.15);
  letter-spacing: -0.03em;
  line-height: 1;
}

.stat-label {
  font-family: var(--font-body);
  font-size: 1rem;
  color: var(--text-secondary);
  margin-top: 12px;
}

@media (max-width: 768px) {
  .stats__grid {
    grid-template-columns: 1fr;
  }
}
`;

const stats = [
  { value: 30, suffix: "%", label: "De CTR en moyenne" },
  { value: 10, suffix: "M", label: "De vues générées" },
  { value: 300, suffix: "", label: "Projets réalisés" },
] as const;

function easeOut(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

function useCountUp(active: boolean, target: number) {
  const [display, setDisplay] = useState(0);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!active || hasAnimated.current) return;
    hasAnimated.current = true;

    const duration = 2000;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeOut(progress);
      setDisplay(Math.round(target * eased));

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setDisplay(target);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [active, target]);

  return display;
}

function StatCard({
  value,
  suffix,
  label,
  animate,
}: {
  value: number;
  suffix: string;
  label: string;
  animate: boolean;
}) {
  const count = useCountUp(animate, value);
  const fadeClass = animate ? " fade-title is-visible" : " fade-title";

  return (
    <BorderGlow
      className="stat-card"
      glowColor="270 70 45"
      backgroundColor="#1A1226"
      borderRadius={16}
      glowRadius={40}
      glowIntensity={0.8}
      coneSpread={25}
      colors={["#6B21A8", "#9333EA", "#7C3AED"]}
      fillOpacity={0.3}
    >
      <div className="stat-card-content">
        <p className={`stat-number${fadeClass}`}>
          +{count}
          {suffix}
        </p>
        <p className="stat-label">{label}</p>
      </div>
    </BorderGlow>
  );
}

export function Stats() {
  const sectionRef = useRef<HTMLElement>(null);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimate(true);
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
        className="stats"
        aria-label="Statistiques"
      >
        <div className="stats__grid">
          {stats.map((stat) => (
            <StatCard
              key={stat.label}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
              animate={animate}
            />
          ))}
        </div>
      </section>
    </>
  );
}
