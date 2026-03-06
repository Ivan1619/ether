import { faqContent } from "../content/mainPageContent";

export default function FaqSection() {
  return (
    <section
      className="faq reveal-section overflow-visible bg-[linear-gradient(180deg,#7e8d79_0%,#71806d_100%)] [background-image:radial-gradient(circle_at_87%_6%,rgba(239,226,215,0.2)_0%,rgba(239,226,215,0)_34%),linear-gradient(180deg,#7e8d79_0%,#71806d_100%)]"
    >
      <div className="mx-auto grid w-[min(92vw,74rem)] grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] items-start gap-[clamp(1.5rem,4vw,3rem)] max-[900px]:grid-cols-1">
        <div className="faq-copy relative z-[3] top-8 max-[900px]:top-0">
          <p className="mb-4 text-[0.72rem] uppercase tracking-[0.18em] text-[rgba(243,233,224,0.82)]">{faqContent.eyebrow}</p>
          <h2 className="font-display text-[clamp(2.2rem,4vw,3.6rem)] leading-[0.98] text-balance text-[#243224]">{faqContent.title}</h2>
        </div>

        <div
          className="faq-mandala pointer-events-none absolute left-[min(-27rem,-13vw)] top-28 z-[1] aspect-square w-[min(46rem,65vw)] scale-[1.7] [--faq-core-size:min(18rem,33vw)] [--faq-join-shift:8.139%] max-[900px]:left-[-9.5rem] max-[900px]:top-[6.2rem] max-[900px]:w-[min(35rem,120vw)] max-[900px]:scale-[1.13] max-[900px]:[--faq-core-size:min(14.5rem,52vw)] max-[900px]:[--faq-join-shift:8.8%] max-[700px]:left-[-8.6rem] max-[700px]:top-24 max-[700px]:w-[min(29rem,145vw)] max-[700px]:scale-[1.1] max-[700px]:[--faq-core-size:min(11.8rem,54vw)] max-[700px]:[--faq-join-shift:9%]"
          aria-hidden="true"
        >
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

        <div className="faq-list stagger-in relative z-[3] grid gap-4">
          {faqContent.items.map((item) => (
            <details
              className="faq-item stagger-item relative rounded-[1.2rem] border border-[rgba(255,248,243,0.6)] bg-[linear-gradient(180deg,rgba(243,232,223,0.97)_0%,rgba(232,216,204,0.95)_100%)] px-5 py-5 shadow-[0_14px_24px_rgba(28,35,26,0.16)]"
              key={item.question}
            >
              <summary className="cursor-pointer list-none pr-8 font-semibold">{item.question}</summary>
              <p className="mt-4 leading-7 text-[rgba(35,43,32,0.8)]">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
