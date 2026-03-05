import { aboutContent } from "../content/mainPageContent";

export default function AboutSection() {
  return (
    <section id="about" className="about reveal-section">
      <div className="about-inner">
        <h2>{aboutContent.title}</h2>
        <p>{aboutContent.body}</p>
      </div>
      <div className="about-mandala" aria-hidden="true">
        <div className="about-mandala-wrap">
          <div className="about-mandala-shift about-mandala-shift-top">
            <img className="about-mandala-outer" src="/et.svg" alt="" />
          </div>
          <div className="about-mandala-shift about-mandala-shift-bottom">
            <img className="about-mandala-outer about-mandala-outer-bottom" src="/et.svg" alt="" />
          </div>
          <img className="about-mandala-core" src="/ether-logo-test-1.svg" alt="" />
        </div>
      </div>
    </section>
  );
}
