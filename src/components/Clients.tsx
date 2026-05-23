"use client";

import GradientText from "@/components/GradientText";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { clients } from "@/data/clients";

const styles = `
.clients {
  display: flex;
  justify-content: center;
  padding: var(--space-section) 0;
}

.clients__inner {
  width: 100%;
  max-width: 1000px;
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

.clients__grid > * {
  opacity: 0;
  transform: translateY(20px);
  transition:
    opacity 0.8s cubic-bezier(0.25, 0, 0, 1),
    transform 0.8s cubic-bezier(0.25, 0, 0, 1);
}

.clients.is-visible .clients__grid > * {
  opacity: 1;
  transform: translateY(0);
}

.clients.is-visible .clients__grid > *:nth-child(1) {
  transition-delay: 0.1s;
}

.clients.is-visible .clients__grid > *:nth-child(2) {
  transition-delay: 0.2s;
}

.clients.is-visible .clients__grid > *:nth-child(3) {
  transition-delay: 0.3s;
}

.clients.is-visible .clients__grid > *:nth-child(4) {
  transition-delay: 0.4s;
}

.clients.is-visible .clients__grid > *:nth-child(5) {
  transition-delay: 0.5s;
}

.clients.is-visible .clients__grid > *:nth-child(6) {
  transition-delay: 0.6s;
}

@media (prefers-reduced-motion: reduce) {
  .fade-title,
  .clients__grid > * {
    opacity: 1;
    transform: none;
    transition: none;
  }
}

.clients__title {
  font-family: var(--font-display);
  font-size: clamp(2rem, 4vw, 3.5rem);
  font-weight: 700;
  text-align: center;
  letter-spacing: -0.02em;
  line-height: 1.1;
  margin-bottom: 64px;
  text-shadow:
    0 0 40px rgba(147, 51, 234, 0.3),
    0 0 80px rgba(147, 51, 234, 0.1);
}

.clients__title .text-content {
  font-family: inherit;
  font-size: inherit;
  font-weight: inherit;
  letter-spacing: inherit;
  line-height: inherit;
}

.clients__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.client-card {
  display: flex;
  align-items: center;
  gap: 16px;
  background: linear-gradient(180deg, #2A1840 0%, #1A1226 100%);
  border-top: 1px solid rgba(147, 51, 234, 0.15);
  border-left: 1px solid rgba(147, 51, 234, 0.08);
  border-right: 1px solid rgba(147, 51, 234, 0.08);
  border-bottom: 1px solid rgba(147, 51, 234, 0.05);
  box-shadow: inset 0 1px 0 rgba(180, 120, 255, 0.08);
  border-radius: 16px;
  padding: 24px 28px;
  transition: transform 0.3s ease, filter 0.3s ease;
  cursor: pointer;
}

.client-card:hover,
.clients.is-visible .client-card:hover {
  transform: scale(1.03);
  filter: brightness(1.15);
  border-top-color: rgba(147, 51, 234, 0.22);
  border-left-color: rgba(147, 51, 234, 0.12);
  border-right-color: rgba(147, 51, 234, 0.12);
  border-bottom-color: rgba(147, 51, 234, 0.08);
}

.client-card__avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: #241832;
  border: 1px solid rgba(255, 255, 255, 0.1);
  flex-shrink: 0;
  overflow: hidden;
}

.client-card__avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.client-card__info {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.client-card__name {
  font-family: var(--font-display);
  font-size: 15px;
  font-weight: 700;
  color: var(--text-primary);
  line-height: 1.2;
}

.client-card__subscribers {
  font-family: var(--font-body);
  font-size: 13px;
  color: var(--text-secondary);
  line-height: 1.3;
}

@media (max-width: 768px) {
  .clients__grid {
    grid-template-columns: 1fr;
  }
}
`;

export function Clients() {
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
        className={`clients${isVisible ? " is-visible" : ""}`}
        aria-labelledby="clients-title"
      >
        <div className="clients__inner">
          <h2
            id="clients-title"
            className={`clients__title fade-title${isVisible ? " is-visible" : ""}`}
          >
            <GradientText
              colors={["#9333EA", "#F5F0EE", "#7C3AED", "#9333EA"]}
              animationSpeed={8}
              direction="horizontal"
            >
              Ils ont choisi CreaMinia
            </GradientText>
          </h2>
          <div className="clients__grid">
            {clients.map((client) => (
              <article key={client.name} className="client-card">
                <div className="client-card__avatar">
                  {client.avatar ? (
                    <Image
                      src={client.avatar}
                      alt={client.name}
                      width={48}
                      height={48}
                    />
                  ) : null}
                </div>
                <div className="client-card__info">
                  <p className="client-card__name">{client.name}</p>
                  <p className="client-card__subscribers">
                    {client.subscribers}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
