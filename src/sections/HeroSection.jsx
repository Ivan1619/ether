import { heroContent, navLinks } from "../content/mainPageContent";

export default function HeroSection() {
  return (
    <header className="hero reveal-section" id="top">
      <div className="hero-image" />
      <div className="hero-overlay" />

      <nav className="nav">
        <a className="brand-mark" href="#top" aria-label="Ether home">
          <img src="/ether-logo-3.svg" alt="Ether logo" />
        </a>
        <div className="nav-links">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </div>
        <a className="nav-cta" href="#contact">
          BOOK SESSION
        </a>
      </nav>

      <div className="hero-left-block" aria-hidden="true" />

      <div className="mandala-wrap" aria-hidden="true">
        <div className="mandala-outer-shift mandala-outer-shift-top">
          <img className="mandala-outer" src="/et.svg" alt="" />
        </div>
        <div className="mandala-outer-shift mandala-outer-shift-bottom">
          <img className="mandala-outer mandala-outer-bottom" src="/et.svg" alt="" />
        </div>
        <img className="mandala-core-svg" src="/ether-logo-test-1.svg" alt="" />
      </div>

      <div className="hero-content hero-card">
        <p className="eyebrow">{heroContent.eyebrow}</p>
        <h1>
          {heroContent.headline.map((line, index) => (
            <span key={line}>
              {line}
              {index < heroContent.headline.length - 1 ? <br /> : null}
            </span>
          ))}
        </h1>
      </div>
    </header>
  );
}
