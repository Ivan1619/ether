import { useLayoutEffect, useRef, useState } from "react";
import { createTarotCarouselAnimation } from "../animations/siteAnimations";
import { assetPath } from "../utils/assetPath";

const cards = [
  {
    image: assetPath("cards/TheEmpress.png"),
    title: "The Empress",
    description:
      "Abundance, nurturing, fertility, and creative expression. The Empress represents the divine feminine energy and connection to nature.",
  },
  {
    image: assetPath("cards/TheMoon.png"),
    title: "The Moon",
    description:
      "Intuition, dreams, illusions, and the subconscious. The Moon guides us through uncertainty and reveals hidden truths.",
  },
  {
    image: assetPath("cards/TheStar.png"),
    title: "The Star",
    description:
      "Hope, inspiration, serenity, and spiritual guidance. The Star brings renewal and a sense of purpose after difficult times.",
  },
];

const VISIBLE_LOOP_SETS = 3;

export default function TarotCards() {
  const cardsRef = useRef(null);
  const dragProxyRef = useRef(null);
  const nextBtnRef = useRef(null);
  const prevBtnRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useLayoutEffect(() => {
    return createTarotCarouselAnimation({
      cardsElement: cardsRef.current,
      dragProxy: dragProxyRef.current,
      nextButton: nextBtnRef.current,
      prevButton: prevBtnRef.current,
      cardCount: cards.length,
      onActiveIndexChange: setActiveIndex,
    });
  }, []);

  return (
    <section className="tarot-section relative mx-auto w-full max-w-[56rem] overflow-hidden rounded-[1.6rem] border border-[rgba(225,210,196,0.2)] bg-[linear-gradient(180deg,#2f3d2e_0%,#283526_100%)] px-[clamp(1.3rem,3vw,2.5rem)] pb-10 pt-11 text-[#f1e8df] shadow-[0_24px_38px_rgba(20,25,18,0.3),0_44px_70px_rgba(13,18,12,0.34)] max-[700px]:rounded-[1.3rem] max-[700px]:px-4 max-[700px]:pb-8 max-[700px]:pt-8">
      <div className="section-head">
        <p className="mb-2 text-[0.58rem] uppercase tracking-[0.18em] text-[rgba(241,232,223,0.74)]">Card Reflection</p>
        <h2 className="font-display text-[clamp(2.2rem,4vw,3rem)]">Explore the Tarot</h2>
        <p className="mt-3 max-w-[32rem] leading-7 text-[rgba(241,232,223,0.82)]">
          Move through the cards and notice which message meets you where you are.
        </p>
      </div>

      <div className="tarot-gallery relative flex min-h-[18rem] w-full items-center justify-center overflow-hidden pt-8 max-[700px]:min-h-[14rem] max-[700px]:pt-6">
        <ul className="tarot-cards" ref={cardsRef}>
          {[...Array(VISIBLE_LOOP_SETS)].map((_, repeatIndex) =>
            cards.map((card, cardIndex) => (
              <li key={`${repeatIndex}-${cardIndex}`} style={{ backgroundImage: `url(${card.image})` }} />
            )),
          )}
        </ul>
      </div>

      <div className="tarot-actions mt-7 flex items-center justify-center gap-6 max-[700px]:flex-col max-[700px]:gap-3">
        <button
          type="button"
          className="w-[10rem] rounded-full bg-[#eadbd1] px-6 py-3 text-[0.7rem] uppercase tracking-[0.1em] text-[#2a3828] transition hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(0,0,0,0.3)] max-[700px]:w-full"
          ref={prevBtnRef}
        >
          {"<"} Prev
        </button>
        <button
          type="button"
          className="w-[10rem] rounded-full bg-[#eadbd1] px-6 py-3 text-[0.7rem] uppercase tracking-[0.1em] text-[#2a3828] transition hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(0,0,0,0.3)] max-[700px]:w-full"
          ref={nextBtnRef}
        >
          Next {">"}
        </button>
      </div>

      <div className="tarot-description mx-auto max-w-[40rem] px-4 pb-2 pt-8 text-center max-[700px]:px-0 max-[700px]:pt-6">
        <h3 className="font-display text-[2rem] text-[#eadbd1] max-[700px]:text-[1.7rem]">{cards[activeIndex].title}</h3>
        <p className="mt-3 text-base leading-[1.72]">{cards[activeIndex].description}</p>
      </div>

      <div className="drag-proxy" ref={dragProxyRef} />
    </section>
  );
}
