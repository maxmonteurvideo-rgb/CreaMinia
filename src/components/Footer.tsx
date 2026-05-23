const styles = `
.footer {
  width: 100%;
  border-top: 1px solid rgba(147, 51, 234, 0.1);
  padding: 48px 0 32px;
}

.footer__inner {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-inline: clamp(1.5rem, 5vw, 4rem);
}

.footer__copyright {
  font-family: var(--font-body);
  font-size: 13px;
  color: var(--text-muted);
}

.footer__links {
  display: flex;
  align-items: center;
  gap: 24px;
}

.footer__email {
  font-family: var(--font-body);
  font-size: 13px;
  color: var(--text-secondary);
  text-decoration: none;
  transition: color 0.2s ease;
}

.footer__email:hover {
  color: var(--text-primary);
}

@media (max-width: 640px) {
  .footer__inner {
    flex-direction: column;
    gap: 16px;
    text-align: center;
  }
}
`;

export function Footer() {
  return (
    <>
      <style>{styles}</style>
      <footer className="footer">
        <div className="footer__inner">
          <p className="footer__copyright">
            © 2025 CreaMinia. Tous droits réservés.
          </p>
          <div className="footer__links">
            <a
              href="mailto:max.monteur.video@gmail.com"
              className="footer__email"
            >
              max.monteur.video@gmail.com
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
