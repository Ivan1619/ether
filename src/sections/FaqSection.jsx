import { faqContent } from "../content/mainPageContent";

export default function FaqSection() {
  return (
    <section className="faq reveal-section">
      <h3 className="faq-title">{faqContent.title}</h3>
      <div className="faq-mandala" aria-hidden="true">
        <div className="faq-mandala-wrap">
          <div className="faq-mandala-shift faq-mandala-shift-top">
            <img className="faq-mandala-outer" src="/et.svg" alt="" />
          </div>
          <div className="faq-mandala-shift faq-mandala-shift-bottom">
            <img className="faq-mandala-outer faq-mandala-outer-bottom" src="/et.svg" alt="" />
          </div>
          <img className="faq-mandala-core" src="/ether-logo-test-1.svg" alt="" />
        </div>
      </div>
      <div className="faq-list">
        {Array.from({ length: faqContent.pillCount }, (_, index) => (
          <div className="faq-pill" key={`faq-pill-${index + 1}`} />
        ))}
      </div>
    </section>
  );
}
