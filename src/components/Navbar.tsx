const styles = `
  .navbar {
    position: fixed;
    top: 12px;
    left: 50%;
    transform: translateX(-50%);
    z-index: 100;
    width: calc(100% - 48px);
    max-width: 1200px;
    padding: 14px 28px;
    background: rgba(10, 6, 16, 0.6);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    border: 1px solid rgba(255, 255, 255, 0.08);
    border-radius: 50px;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .navbar__logo {
    flex: 1 1 0;
    font-family: var(--font-display);
    font-size: 20px;
    color: var(--text-primary);
    font-weight: 700;
    letter-spacing: -0.02em;
    text-decoration: none;
  }

  .navbar__links {
    display: flex;
    gap: 32px;
    list-style: none;
    margin: 0;
    padding: 0;
    flex: 0 0 auto;
  }

  .navbar__links a {
    font-family: var(--font-body);
    font-size: 14px;
    color: var(--text-secondary);
    text-transform: uppercase;
    letter-spacing: 0.05em;
    text-decoration: none;
    transition: color 0.2s ease;
  }

  .navbar__links a:hover {
    color: var(--text-primary);
  }

  .navbar__cta-wrap {
    flex: 1 1 0;
    display: flex;
    justify-content: flex-end;
  }

  .navbar__cta {
    background: #9333ea;
    color: white;
    border: none;
    border-radius: 50px;
    padding: 8px 24px;
    font-family: var(--font-body);
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
    text-decoration: none;
    transition: transform 0.2s ease;
  }

  .navbar__cta:hover {
    transform: scale(1.05);
  }
`;

export function Navbar() {
  return (
    <>
      <style>{styles}</style>
      <nav className="navbar" aria-label="Navigation principale">
        <a href="#" className="navbar__logo">
          CreaMinia
        </a>
        <ul className="navbar__links">
          <li>
            <a href="#carousel">Projets</a>
          </li>
          <li>
            <a href="#method">Méthode</a>
          </li>
          <li>
            <a href="#pricing">Offres</a>
          </li>
          <li>
            <a href="#faq">FAQ</a>
          </li>
        </ul>
        <div className="navbar__cta-wrap">
          <a href="#contact" className="navbar__cta">
            Contact
          </a>
        </div>
      </nav>
    </>
  );
}
