const styles = `
.animated-background {
  position: fixed;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  overflow: hidden;
}

.animated-background__blobs {
  position: absolute;
  inset: 0;
  opacity: 0.5;
}

.animated-background__blob {
  position: absolute;
  border-radius: 50%;
  filter: blur(100px);
  will-change: transform;
}

.animated-background__blob--1 {
  width: 420px;
  height: 420px;
  top: 8%;
  left: -6%;
  background: radial-gradient(
    circle,
    rgba(147, 51, 234, 0.1) 0%,
    transparent 70%
  );
  animation: blob-drift-1 22s ease-in-out infinite alternate;
}

.animated-background__blob--2 {
  width: 380px;
  height: 380px;
  top: 55%;
  right: -4%;
  background: radial-gradient(
    circle,
    rgba(107, 33, 168, 0.12) 0%,
    transparent 70%
  );
  animation: blob-drift-2 18s ease-in-out infinite alternate;
}

.animated-background__blob--3 {
  width: 500px;
  height: 500px;
  bottom: -12%;
  left: 28%;
  background: radial-gradient(
    circle,
    rgba(120, 40, 200, 0.08) 0%,
    transparent 70%
  );
  animation: blob-drift-3 25s ease-in-out infinite alternate;
}

.animated-background__blob--4 {
  width: 320px;
  height: 320px;
  top: 32%;
  left: 52%;
  background: radial-gradient(
    circle,
    rgba(160, 60, 220, 0.07) 0%,
    transparent 70%
  );
  animation: blob-drift-4 15s ease-in-out infinite alternate;
}

.animated-background__blob--5 {
  width: 400px;
  height: 400px;
  top: -8%;
  right: 22%;
  background: radial-gradient(
    circle,
    rgba(147, 51, 234, 0.08) 0%,
    transparent 70%
  );
  animation: blob-drift-5 20s ease-in-out infinite alternate;
}

@keyframes blob-drift-1 {
  0% {
    transform: translate(0, 0);
  }
  100% {
    transform: translate(120px, 80px);
  }
}

@keyframes blob-drift-2 {
  0% {
    transform: translate(0, 0);
  }
  100% {
    transform: translate(-90px, -110px);
  }
}

@keyframes blob-drift-3 {
  0% {
    transform: translate(0, 0);
  }
  100% {
    transform: translate(-70px, 60px);
  }
}

@keyframes blob-drift-4 {
  0% {
    transform: translate(0, 0);
  }
  100% {
    transform: translate(100px, -70px);
  }
}

@keyframes blob-drift-5 {
  0% {
    transform: translate(0, 0);
  }
  100% {
    transform: translate(-60px, 100px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .animated-background__blob {
    animation: none;
  }
}
`;

export function AnimatedBackground() {
  return (
    <>
      <style>{styles}</style>
      <div className="animated-background" aria-hidden="true">
        <div className="animated-background__blobs">
          <div className="animated-background__blob animated-background__blob--1" />
          <div className="animated-background__blob animated-background__blob--2" />
          <div className="animated-background__blob animated-background__blob--3" />
          <div className="animated-background__blob animated-background__blob--4" />
          <div className="animated-background__blob animated-background__blob--5" />
        </div>
      </div>
    </>
  );
}
