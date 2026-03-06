export default function FooterSection() {
  return (
    <footer className="footer relative flex min-h-[24rem] items-end overflow-hidden bg-[linear-gradient(180deg,#7a8976_0%,#72816d_100%)] pb-8 shadow-[inset_0_30px_36px_rgba(29,36,27,0.15)] [--footer-mandala-size:48rem] [--footer-mandala-zoom:1.5] max-[900px]:min-h-[19rem] max-[700px]:min-h-[15rem]">
      <div className="footer-mandala" aria-hidden="true">
        <div className="footer-mandala-wrap">
          <div className="footer-mandala-shift footer-mandala-shift-top">
            <img className="footer-mandala-outer" src="/et.svg" alt="" />
          </div>
          <div className="footer-mandala-shift footer-mandala-shift-bottom">
            <img className="footer-mandala-outer footer-mandala-outer-bottom" src="/et.svg" alt="" />
          </div>
          <img className="footer-mandala-core" src="/ether-logo-test-1.svg" alt="" />
        </div>
      </div>

      <div className="footer-content relative z-[2] mx-auto grid w-[min(92vw,74rem)] grid-cols-[minmax(0,1.2fr)_auto_auto] items-end gap-8 text-[#f4ebe4] max-[900px]:grid-cols-1">
        <div className="footer-brand">
          <img
            className="mb-4 w-[clamp(5rem,8vw,6.5rem)] [filter:brightness(0)_saturate(100%)_invert(92%)_sepia(10%)_saturate(206%)_hue-rotate(338deg)_brightness(99%)_contrast(92%)]"
            src="/ether-logo-3.svg"
            alt="Ether logo"
          />
          <p className="m-0 leading-7">Tarot and theta healing sessions designed with calm presence, care, and clear direction.</p>
        </div>

        <div className="footer-links grid justify-items-start gap-2 text-[0.78rem] uppercase tracking-[0.14em]">
          <a href="#about">About</a>
          <a href="#services">Sessions</a>
          <a href="#journey">Tarot</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer-meta grid gap-1 text-right text-[0.86rem] max-[900px]:text-left">
          <p className="m-0 leading-7">Private online practice</p>
          <p className="m-0 leading-7">Available by inquiry</p>
        </div>
      </div>
    </footer>
  );
}
