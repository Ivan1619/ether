import { aboutContent } from "../content/mainPageContent";
import { assetPath } from "../utils/assetPath";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="about reveal-section z-[2] overflow-visible bg-[linear-gradient(180deg,#f0e4db_0%,#efe3db_72%)] [background-image:radial-gradient(circle_at_92%_10%,rgba(126,145,122,0.18)_0%,rgba(126,145,122,0)_34%),linear-gradient(180deg,#f0e4db_0%,#efe3db_72%)]"
    >
      <div className="relative z-[3] mx-auto grid w-full max-w-[74rem] grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] gap-[clamp(1.5rem,4vw,3rem)] max-[900px]:grid-cols-1">
        <div className="rounded-[1.5rem] border border-[rgba(255,248,242,0.56)] bg-[rgba(246,238,231,0.72)] p-[clamp(1.4rem,2.5vw,2rem)] shadow-[0_14px_34px_rgba(33,40,30,0.14)] backdrop-blur-md">
          <p className="mb-4 text-[0.72rem] uppercase tracking-[0.18em] text-[rgba(42,52,39,0.72)]">{aboutContent.eyebrow}</p>
          <h2 className="font-display text-[clamp(2.2rem,4vw,3.6rem)] leading-[0.98] text-balance">{aboutContent.title}</h2>
          <p className="mt-4 max-w-[40rem] text-base leading-7 text-[rgba(38,45,35,0.82)]">{aboutContent.body}</p>
          <div className="mt-6 border-t border-[rgba(74,88,71,0.14)] pt-5 font-display text-[1.45rem] leading-[1.28] text-[rgba(40,50,37,0.9)]">
            {aboutContent.note}
          </div>
        </div>

        <div className="about-principles stagger-in grid gap-4">
          {aboutContent.principles.map((principle) => (
            <article
              className="principle-card stagger-item rounded-[1.25rem] border border-[rgba(255,248,243,0.55)] bg-[rgba(255,251,247,0.82)] px-6 py-5 shadow-[0_18px_34px_rgba(34,43,33,0.12)] max-[700px]:px-5 max-[700px]:py-4"
              key={principle.title}
            >
              <h3 className="mb-2 font-display text-[1.6rem]">{principle.title}</h3>
              <p className="leading-7">{principle.body}</p>
            </article>
          ))}
        </div>
      </div>

      <div
        className="about-mandala pointer-events-none absolute right-[min(-43rem,-36vw)] top-full z-[1] aspect-square w-[min(78rem,108vw)] translate-y-[-49.85%] scale-[1.4] max-[900px]:right-[min(-27rem,-46vw)] max-[900px]:w-[min(58rem,132vw)] max-[900px]:translate-y-[-50%] max-[900px]:opacity-70 max-[700px]:right-[min(-18rem,-58vw)] max-[700px]:w-[min(44rem,150vw)] max-[700px]:opacity-40"
        aria-hidden="true"
      >
        <div className="about-mandala-wrap">
          <div className="about-mandala-shift about-mandala-shift-top">
            <img className="about-mandala-outer" src={assetPath("et.svg")} alt="" />
          </div>
          <div className="about-mandala-shift about-mandala-shift-bottom">
            <img className="about-mandala-outer about-mandala-outer-bottom" src={assetPath("et.svg")} alt="" />
          </div>
          <img className="about-mandala-core" src={assetPath("ether-logo-1-test-orange.svg")} alt="" />
        </div>
      </div>
    </section>
  );
}
