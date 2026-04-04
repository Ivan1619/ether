import { useState } from "react";
import { faqContent } from "../content/mainPageContent";

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section
      className="faq reveal-section z-[2] overflow-x-visible [overflow-y:clip] bg-[linear-gradient(180deg,#7e8d79_0%,#71806d_100%)] [background-image:radial-gradient(circle_at_87%_6%,rgba(239,226,215,0.2)_0%,rgba(239,226,215,0)_34%),linear-gradient(180deg,#7e8d79_0%,#71806d_100%)]"
    >
      <div className="mx-auto grid w-full max-w-[74rem] grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] items-start gap-[clamp(1.5rem,4vw,3rem)] max-[900px]:grid-cols-1">
        <div className="faq-copy relative top-6 z-[3] max-[900px]:top-0">
          <p className="mb-4 text-[0.72rem] uppercase tracking-[0.18em] text-[rgba(243,233,224,0.82)]">{faqContent.eyebrow}</p>
          <h2 className="font-display text-[clamp(2.2rem,4vw,3.6rem)] leading-[0.98] text-balance text-[#243224]">{faqContent.title}</h2>
        </div>

        <div className="faq-list stagger-in relative z-[3] grid gap-4">
          {faqContent.items.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                className={`faq-item stagger-item relative rounded-[1.2rem] border border-[rgba(255,248,243,0.6)] bg-[linear-gradient(180deg,rgba(243,232,223,0.97)_0%,rgba(232,216,204,0.95)_100%)] px-5 py-5 shadow-[0_14px_24px_rgba(28,35,26,0.16)] max-[700px]:px-4 max-[700px]:py-4 ${isOpen ? "is-open" : ""}`}
                key={item.question}
              >
                <button
                  aria-expanded={isOpen}
                  className="faq-summary block w-full cursor-pointer pr-8 text-left font-semibold max-[700px]:text-[0.95rem] max-[700px]:leading-6"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  type="button"
                >
                  {item.question}
                </button>
                <div className="faq-answer-shell">
                  <p className="faq-answer-copy leading-7 text-[rgba(35,43,32,0.8)]">{item.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
