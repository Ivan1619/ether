import { assetPath } from "../utils/assetPath";

export default function FooterSection() {
  return (
    <footer className="footer relative flex min-h-[24rem] items-end overflow-hidden bg-[linear-gradient(180deg,#7a8976_0%,#72816d_100%)] pb-8 shadow-[inset_0_30px_36px_rgba(29,36,27,0.15)] [--footer-mandala-size:48rem] [--footer-mandala-zoom:1.5] max-[900px]:min-h-[19rem] max-[700px]:min-h-[15rem]">
      <div className="footer-mandala" aria-hidden="true">
        <div className="footer-mandala-wrap">
          <div className="footer-mandala-shift footer-mandala-shift-top">
            <img className="footer-mandala-outer" src={assetPath("et.svg")} alt="" />
          </div>
          <div className="footer-mandala-shift footer-mandala-shift-bottom">
            <img className="footer-mandala-outer footer-mandala-outer-bottom" src={assetPath("et.svg")} alt="" />
          </div>
          <img className="footer-mandala-core" src={assetPath("ether-logo-1-test-orange.svg")} alt="" />
        </div>
      </div>

    </footer>
  );
}
