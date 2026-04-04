import { journeyIntro } from "../content/mainPageContent";
import TarotCards from "../components/TarotCards";

export default function JourneySection() {
  return (
    <section
      id="journey"
      className="tarot-wrap reveal-section bg-[linear-gradient(180deg,#7c8b78_0%,#74836f_100%)] [background-image:radial-gradient(circle_at_84%_18%,rgba(236,225,216,0.2)_0%,rgba(236,225,216,0)_34%),linear-gradient(180deg,#7c8b78_0%,#74836f_100%)]"
    >
      <div className="mx-auto grid w-full max-w-[74rem] gap-8">
        <div className="max-w-[42rem]">
          <p className="mb-4 text-[0.72rem] uppercase tracking-[0.18em] text-[rgba(241,232,223,0.82)]">{journeyIntro.eyebrow}</p>
          <h2 className="font-display text-[clamp(2.2rem,4vw,3.6rem)] leading-[0.98] text-balance text-[#f6efe7]">{journeyIntro.title}</h2>
          <p className="mt-4 max-w-[40rem] text-base leading-7 text-[rgba(241,232,223,0.82)]">{journeyIntro.body}</p>
        </div>
        <TarotCards />
      </div>
    </section>
  );
}
