import { heroContent, navLinks } from "../content/mainPageContent";
import { assetPath } from "../utils/assetPath";

export default function DesktopHeroSection() {
  return (
    <header className="hero reveal-section relative h-[200vh] overflow-hidden" id="top">
      <div
        className="hero-image absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg,#5f6f5e 0%,#6f816e 24%,#8e9d89 47%,#e8ddd6 50%,#e8ddd6 100%),radial-gradient(circle at 50% 48%, rgba(252, 246, 240, 0.26) 0%, rgba(252, 246, 240, 0) 36%)",
        }}
      />
      <div
        className="hero-overlay absolute inset-0 opacity-65"
        style={{
          background:
            "radial-gradient(circle at 84% 16%, rgba(248, 244, 239, 0.34) 0%, rgba(248, 244, 239, 0) 46%),linear-gradient(120deg, rgba(35, 48, 39, 0.28) 0%, rgba(35, 48, 39, 0) 46%),linear-gradient(180deg, rgba(26, 34, 29, 0) 0%, rgba(26, 34, 29, 0.24) 100%)",
        }}
      />

      <nav
        className="nav fixed left-1/2 top-4 z-[200] flex w-[min(92vw,73rem)] -translate-x-1/2 items-center justify-between gap-6 rounded-full border border-[rgba(243,232,223,0.34)] bg-[linear-gradient(180deg,rgba(77,92,75,0.58)_0%,rgba(58,70,57,0.3)_100%)] px-[clamp(0.9rem,2vw,1.35rem)] py-[0.55rem] shadow-[0_20px_45px_rgba(26,32,24,0.18)] backdrop-blur-md transition-[padding,background-color,box-shadow] duration-300"
        data-nav-variant="desktop"
      >
        <a className="brand-mark brand-mark-target flex items-center gap-3" href="#top" aria-label="Ether home">
          <span className="brand-mark-inner flex shrink-0 items-center justify-center">
            <img
              className="block w-[clamp(6.2rem,8.8vw,8rem)] opacity-0 [filter:brightness(0)_saturate(100%)_invert(92%)_sepia(10%)_saturate(206%)_hue-rotate(338deg)_brightness(99%)_contrast(92%)_drop-shadow(0_3px_8px_rgba(20,24,18,0.18))]"
              src={assetPath("ether-logo.svg")}
              alt="Ether logo"
            />
          </span>
          <span>
            <span className="block text-[0.68rem] uppercase tracking-[0.24em] text-[rgba(233,224,216,0.62)]">Tarot & Theta Healing</span>
            <span className="font-display text-[1.3rem] tracking-[0.04em] text-[#f5ede6]">Ether</span>
          </span>
        </a>

        <div className="nav-links ml-auto mr-6 flex items-center justify-center gap-[clamp(1.4rem,2.4vw,2.4rem)] text-[0.72rem] font-medium tracking-[0.14em] text-[#e9e0d8] uppercase [text-shadow:0_1px_2px_rgba(20,24,18,0.38)]">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </div>

        <a
          className="nav-cta justify-self-end rounded-full border border-[rgba(255,255,255,0.45)] bg-[linear-gradient(180deg,#f2e3d7_0%,#dcc7b8_100%)] px-6 py-3 text-[0.68rem] tracking-[0.14em] uppercase shadow-[0_8px_18px_rgba(31,36,28,0.26)] transition hover:-translate-y-0.5 hover:shadow-[0_12px_24px_rgba(31,36,28,0.3)]"
          href="#contact"
        >
          BOOK SESSION
        </a>
      </nav>

      <div
        className="hero-mandala mandala-wrap pointer-events-none absolute left-1/2 top-1/2 z-[1] aspect-square w-[min(72rem,114vw)] -translate-x-1/2 -translate-y-1/2 scale-[1.4] [--hero-mandala-scale:1.4] [--mandala-core-size:min(24rem,40vw)] [--outer-join-shift:8.139%]"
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

      <div className="hero-content hero-card absolute bottom-[clamp(1.8rem,3vh,3.1rem)] left-[clamp(1.2rem,3vw,2.1rem)] z-[2] max-w-[min(24rem,31vw)] overflow-hidden rounded-md border border-[rgba(228,218,209,0.42)] bg-[linear-gradient(160deg,rgba(104,118,102,0.92)_0%,rgba(86,100,84,0.96)_100%)] px-[1.4rem] py-[1.2rem] text-[#f5efe8] shadow-[0_18px_34px_rgba(30,35,26,0.26),0_34px_75px_rgba(18,22,16,0.28)] [transform:translateZ(48px)]">
        <p className="eyebrow mb-2 text-[0.58rem] tracking-[0.18em] uppercase">{heroContent.eyebrow}</p>
        <h1 className="font-display text-[clamp(2.2rem,3.8vw,3rem)] leading-[0.94] text-balance">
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
