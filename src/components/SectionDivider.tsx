"use client";

export function SectionDivider() {
  return (
    <>
      <style>{`
        .section-divider {
          width: 100%;
          height: 1px;
          margin: 0 auto;
          position: relative;
          max-width: 900px;
        }
        .section-divider::before {
          content: '';
          position: absolute;
          inset: -20px 0;
          background: radial-gradient(ellipse at 50% 50%, rgba(147, 51, 234, 0.15) 0%, transparent 70%);
        }
        .section-divider::after {
          content: '';
          position: absolute;
          top: 0;
          left: 10%;
          right: 10%;
          height: 1px;
          background: linear-gradient(90deg, transparent 0%, rgba(147, 51, 234, 0.3) 30%, rgba(147, 51, 234, 0.5) 50%, rgba(147, 51, 234, 0.3) 70%, transparent 100%);
        }
      `}</style>
      <div className="section-divider" />
    </>
  );
}
