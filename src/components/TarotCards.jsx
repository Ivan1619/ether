import { useLayoutEffect, useRef, useState } from "react";
import { createTarotCarouselAnimation } from "../animations/siteAnimations";

const cards = [
  {
    image: "/cards/TheEmpress.png",
    title: "The Empress",
    description:
      "Abundance, nurturing, fertility, and creative expression. The Empress represents the divine feminine energy and connection to nature.",
  },
  {
    image: "/cards/TheMoon.png",
    title: "The Moon",
    description:
      "Intuition, dreams, illusions, and the subconscious. The Moon guides us through uncertainty and reveals hidden truths.",
  },
  {
    image: "/cards/TheStar.png",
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
    <section className="tarot-section">
      <div className="section-head center">
        <p className="kicker">Divine Guidance</p>
        <h2>Explore the Tarot</h2>
        <p>Discover the wisdom and insight each card holds for your journey</p>
      </div>

      <div className="tarot-gallery">
        <ul className="tarot-cards" ref={cardsRef}>
          {[...Array(VISIBLE_LOOP_SETS)].map((_, repeatIndex) =>
            cards.map((card, cardIndex) => (
              <li key={`${repeatIndex}-${cardIndex}`} style={{ backgroundImage: `url(${card.image})` }} />
            )),
          )}
        </ul>
      </div>

      <div className="tarot-actions">
        <button type="button" className="tarot-btn tarot-prev" ref={prevBtnRef}>
          {"<"} Prev
        </button>
        <button type="button" className="tarot-btn tarot-next" ref={nextBtnRef}>
          Next {">"}
        </button>
      </div>

      <div className="tarot-description">
        <h3>{cards[activeIndex].title}</h3>
        <p>{cards[activeIndex].description}</p>
      </div>

      <div className="drag-proxy" ref={dragProxyRef} />
    </section>
  );
}
