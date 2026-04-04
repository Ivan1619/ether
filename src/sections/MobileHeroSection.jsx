import { useState } from "react";
import { heroContent, navLinks } from "../content/mainPageContent";
import { assetPath } from "../utils/assetPath";

const mobileHeroBody = "Private online tarot readings and theta healing sessions with calm, focused guidance.";

export default function MobileHeroSection() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="hero reveal-section relative min-h-[100svh] overflow-hidden" id="top">
      <div
        className="hero-image absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg,#5f6f5e 0%,#6f816e 26%,#8e9d89 56%,#e8ddd6 100%),radial-gradient(circle at 50% 42%, rgba(252, 246, 240, 0.22) 0%, rgba(252, 246, 240, 0) 38%)",
        }}
      />
      <div
        className="hero-overlay absolute inset-0 opacity-70"
        style={{
          background:
            "radial-gradient(circle at 82% 14%, rgba(248, 244, 239, 0.22) 0%, rgba(248, 244, 239, 0) 42%),linear-gradient(180deg, rgba(26, 34, 29, 0.05) 0%, rgba(26, 34, 29, 0.16) 100%)",
        }}
      />

      <nav
        className="nav fixed left-4 right-4 top-3 z-[200] flex items-center justify-between gap-3 rounded-full border border-[rgba(243,232,223,0.28)] bg-[linear-gradient(180deg,rgba(77,92,75,0.74)_0%,rgba(58,70,57,0.54)_100%)] px-3 py-2 shadow-[0_18px_34px_rgba(22,27,20,0.22)] backdrop-blur-md"
        data-nav-variant="mobile"
      >
        <a className="brand-mark brand-mark-target flex min-w-0 items-center gap-3" href="#top" aria-label="Ether home" onClick={closeMenu}>
          <span className="brand-mark-inner flex shrink-0 items-center justify-center">
            <img
              className="block w-[5.35rem] opacity-0 [filter:brightness(0)_saturate(100%)_invert(92%)_sepia(10%)_saturate(206%)_hue-rotate(338deg)_brightness(99%)_contrast(92%)_drop-shadow(0_3px_8px_rgba(20,24,18,0.18))]"
              src={assetPath("ether-logo.svg")}
              alt="Ether logo"
            />
          </span>
          <span className="hidden min-[560px]:block min-w-0">
            <span className="block text-[0.62rem] uppercase tracking-[0.2em] text-[rgba(233,224,216,0.62)]">Tarot & Theta Healing</span>
            <span className="font-display text-[1.1rem] tracking-[0.04em] text-[#f5ede6]">Ether</span>
          </span>
        </a>

        <button
          aria-controls="mobile-nav-menu"
          aria-expanded={isMenuOpen}
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[rgba(243,232,223,0.22)] bg-[rgba(243,232,223,0.1)] text-[#f5ede6] shadow-[0_10px_20px_rgba(22,28,21,0.18)] transition"
          onClick={() => setIsMenuOpen((open) => !open)}
          type="button"
        >
          <span className="flex flex-col gap-1.5">
            <span className={`block h-px w-5 rounded-full bg-current transition ${isMenuOpen ? "translate-y-[0.44rem] rotate-45" : ""}`} />
            <span className={`block h-px w-5 rounded-full bg-current transition ${isMenuOpen ? "opacity-0" : ""}`} />
            <span className={`block h-px w-5 rounded-full bg-current transition ${isMenuOpen ? "-translate-y-[0.44rem] -rotate-45" : ""}`} />
          </span>
        </button>

        {isMenuOpen ? (
          <div
            className="absolute left-0 right-0 top-[calc(100%+0.75rem)] rounded-[1.45rem] border border-[rgba(243,232,223,0.34)] bg-[linear-gradient(180deg,rgba(63,76,61,0.96)_0%,rgba(49,61,48,0.96)_100%)] p-3 shadow-[0_20px_38px_rgba(22,28,21,0.24)] backdrop-blur-md"
            id="mobile-nav-menu"
          >
            <div className="grid gap-2">
              {navLinks.map((link) => (
                <a
                  className="rounded-full border border-[rgba(243,232,223,0.18)] px-4 py-3 text-[0.72rem] font-medium uppercase tracking-[0.16em] text-[#f5ede6]"
                  href={link.href}
                  key={link.href}
                  onClick={closeMenu}
                >
                  {link.label}
                </a>
              ))}
              <a
                className="mt-1 inline-flex items-center justify-center rounded-full bg-[linear-gradient(180deg,#f2e3d7_0%,#dcc7b8_100%)] px-5 py-3 text-[0.68rem] tracking-[0.16em] uppercase text-[#2f302b] shadow-[0_10px_18px_rgba(21,25,19,0.22)]"
                href="#contact"
                onClick={closeMenu}
              >
                Book Session
              </a>
            </div>
          </div>
        ) : null}
      </nav>

      <div className="relative z-[2] mx-auto flex min-h-[100svh] w-full max-w-[34rem] flex-col px-4 pb-7 pt-[6.9rem]">
        <div className="hero-content hero-card relative overflow-hidden rounded-[1.4rem] border border-[rgba(233,223,214,0.34)] bg-[linear-gradient(160deg,rgba(96,111,92,0.88)_0%,rgba(73,86,69,0.9)_100%)] px-5 py-5 text-[#f5efe8] shadow-[0_18px_34px_rgba(26,31,24,0.22)] backdrop-blur-sm">
          <p className="eyebrow mb-2 text-[0.58rem] tracking-[0.18em] uppercase">{heroContent.eyebrow}</p>
          <h1 className="font-display text-[clamp(2.35rem,9.5vw,4rem)] leading-[0.94] text-balance">
            {heroContent.headline.map((line, index) => (
              <span key={line}>
                {line}
                {index < heroContent.headline.length - 1 ? <br /> : null}
              </span>
            ))}
          </h1>
          <p className="mt-4 max-w-[28rem] text-[0.95rem] leading-6 text-[rgba(245,239,232,0.82)]">{mobileHeroBody}</p>
          <div className="mt-5 grid gap-3 min-[560px]:grid-cols-2">
            <a
              className="inline-flex items-center justify-center rounded-full bg-[linear-gradient(180deg,#f2e3d7_0%,#dcc7b8_100%)] px-5 py-3 text-[0.68rem] tracking-[0.16em] uppercase text-[#2f302b] shadow-[0_12px_20px_rgba(24,29,22,0.24)]"
              href="#contact"
            >
              Book Session
            </a>
            <a
              className="inline-flex items-center justify-center rounded-full border border-[rgba(243,232,223,0.34)] bg-[rgba(243,232,223,0.08)] px-5 py-3 text-[0.68rem] tracking-[0.16em] uppercase text-[#f5ede6]"
              href="#services"
            >
              Explore Sessions
            </a>
          </div>
        </div>

        <div className="relative mt-auto flex justify-center pt-8">
          <div
            className="hero-mandala mandala-wrap pointer-events-none relative aspect-square w-[min(26rem,92vw)] scale-[1.02] [--hero-mandala-scale:1.02] [--mandala-core-size:min(11.5rem,42vw)] [--outer-join-shift:9%]"
            aria-hidden="true"
          >
            <div className="mandala-outer-shift mandala-outer-shift-top">
              <img className="mandala-outer" src={assetPath("et.svg")} alt="" />
            </div>
            <div className="mandala-outer-shift mandala-outer-shift-bottom">
              <img className="mandala-outer mandala-outer-bottom" src={assetPath("et.svg")} alt="" />
            </div>
            <img className="mandala-core-svg" src={assetPath("ether-logo-1-test-orange.svg")} alt="" />
          </div>
        </div>
      </div>
    </header>
  );
}
