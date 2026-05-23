"use client";

import { useEffect, useState } from "react";
import Aurora from "@/components/Aurora";
import GradientText from "@/components/GradientText";
import { Navbar } from "@/components/Navbar";
import { ThumbnailCarousel } from "@/components/ThumbnailCarousel";
import styles from "./Hero.module.css";

const fadeTitleStyles = `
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
`;

export function Hero() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 300);
    return () => clearTimeout(timer);
  }, []);

  const fadeClass = visible ? " fade-title is-visible" : " fade-title";

  return (
    <>
      <style>{fadeTitleStyles}</style>
      <section className="hero" style={{ paddingTop: 80 }}>
        <div
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 0,
            opacity: 0.6,
          }}
        >
          <Aurora
            colorStops={["#3B0764", "#7C3AED", "#3B0764"]}
            amplitude={1.2}
            blend={0.6}
            speed={0.8}
          />
        </div>
        <Navbar />
        <div className="hero__inner" style={{ position: "relative", zIndex: 1 }}>
          <div className={styles.content}>
            <p className={`${styles.wordmark}${fadeClass}`}>CreaMinia</p>
            <h1 className={`${styles.headline}${fadeClass}`}>
              Des{" "}
              <span
                style={{
                  textShadow:
                    "0 0 30px rgba(204, 16, 32, 0.4), 0 0 60px rgba(255, 107, 53, 0.2)",
                }}
              >
                <GradientText
                  className={styles.headlineGradient}
                  colors={["#CC1020", "#FF6B35", "#F5F0EE", "#CC1020"]}
                  animationSpeed={5}
                  direction="horizontal"
                >
                  miniatures
                </GradientText>
              </span>{" "}
              pensées pour le{" "}
              <span
                style={{
                  textShadow:
                    "0 0 30px rgba(147, 51, 234, 0.4), 0 0 60px rgba(147, 51, 234, 0.2)",
                }}
              >
                <GradientText
                  className={styles.headlineGradient}
                  colors={["#6B21A8", "#F5F0EE", "#9333EA", "#6B21A8"]}
                  animationSpeed={6}
                  direction="horizontal"
                >
                  clic
                </GradientText>
              </span>
            </h1>
            <p className={styles["hero-48h"]}>Livré en 48h</p>
            <a className={styles.cta} href="#contact">
              Commander ma miniature
            </a>
          </div>
          <ThumbnailCarousel />
        </div>
      </section>
    </>
  );
}
