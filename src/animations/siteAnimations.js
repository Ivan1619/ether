import { gsap } from "gsap";
import { Draggable } from "gsap/Draggable";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(Draggable, ScrollTrigger);

const SHAPE_SELECTOR = "path, circle, ellipse, line, polyline, polygon, rect";
const EXCLUDED_SELECTOR = "defs, clipPath, mask, pattern, symbol";

function collectDrawableShapes(svg) {
  return Array.from(svg.querySelectorAll(SHAPE_SELECTOR)).filter(
    (shape) => !shape.closest(EXCLUDED_SELECTOR),
  );
}

function buildSeamlessLoop(items, spacing, animateFunc) {
  const overlap = Math.ceil(1 / spacing);
  const startTime = items.length * spacing + 0.5;
  const loopTime = (items.length + overlap) * spacing + 1;
  const rawSequence = gsap.timeline({ paused: true });
  const seamlessLoop = gsap.timeline({
    paused: true,
    repeat: -1,
    onRepeat() {
      if (this._time === this._dur) {
        this._tTime += this._dur - 0.01;
      }
    },
  });

  const totalItems = items.length + overlap * 2;
  for (let i = 0; i < totalItems; i += 1) {
    const index = i % items.length;
    const time = i * spacing;
    rawSequence.add(animateFunc(items[index]), time);
    if (i <= items.length) {
      seamlessLoop.add(`label${i}`, time);
    }
  }

  rawSequence.time(startTime);
  seamlessLoop
    .to(rawSequence, {
      time: loopTime,
      duration: loopTime - startTime,
      ease: "none",
    })
    .fromTo(
      rawSequence,
      { time: overlap * spacing + 1 },
      {
        time: startTime,
        duration: startTime - (overlap * spacing + 1),
        immediateRender: false,
        ease: "none",
      },
    );

  return seamlessLoop;
}

function getServiceCardFoldOffset(card, centerCard, position) {
  if (!card || !centerCard || position === "center") {
    return 0;
  }

  const cardShell = card.closest(".service-card-shell");
  const centerShell = centerCard.closest(".service-card-shell");
  if (!cardShell || !centerShell) {
    return 0;
  }

  const cardRect = cardShell.getBoundingClientRect();
  const centerRect = centerShell.getBoundingClientRect();

  if (position === "left") {
    return centerRect.left - cardRect.right;
  }

  if (position === "right") {
    return centerRect.right - cardRect.left;
  }

  return 0;
}

const SERVICE_CARD_FOLDED_STATES = {
  left: {
    yPercent: 0,
    rotationY: 179.4,
    rotationX: 0,
    z: 32,
    scale: 1,
    autoAlpha: 1,
    transformOrigin: "100% 50%",
  },
  center: {
    x: 0,
    yPercent: 0,
    rotationY: 0,
    rotationX: 0,
    z: -32,
    scale: 0.97,
    autoAlpha: 0.96,
    transformOrigin: "50% 50%",
  },
  right: {
    yPercent: 0,
    rotationY: -179.4,
    rotationX: 0,
    z: 32,
    scale: 1,
    autoAlpha: 1,
    transformOrigin: "0% 50%",
  },
};

const SERVICE_CARD_FINAL_STATES = {
  left: {
    x: 0,
    yPercent: 0,
    rotationY: 14,
    rotationX: 0,
    z: 0,
    scale: 1,
    autoAlpha: 0.92,
    transformOrigin: "100% 50%",
  },
  center: {
    x: 0,
    yPercent: -4,
    rotationY: 0,
    rotationX: 0,
    z: 56,
    scale: 1.03,
    autoAlpha: 1,
    transformOrigin: "50% 50%",
  },
  right: {
    x: 0,
    yPercent: 0,
    rotationY: -14,
    rotationX: 0,
    z: 0,
    scale: 1,
    autoAlpha: 0.92,
    transformOrigin: "0% 50%",
  },
};

export function createMainPageAnimations(rootElement) {
  if (!rootElement) {
    return undefined;
  }

  const cleanupFns = [];
  const context = gsap.context((self) => {
    const select = self.selector;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hero = select(".hero")[0];
    const heroImage = select(".hero-image")[0];
    const heroItems = select(".hero-content > *");
    const mandalaWrap = select(".mandala-wrap")[0];
    const nav = select(".nav")[0];
    const isMobileNav = nav?.dataset.navVariant === "mobile";
    const navBrandInner = select(".brand-mark-inner")[0];
    const navBrandImage = navBrandInner?.querySelector("img");
    const navBrandMeta = select(".brand-mark-target > span:last-child")[0];
    const navLinks = select(".nav-links")[0];
    const navCta = select(".nav-cta")[0];
    const revealSections = select(".reveal-section:not(.hero)");
    const staggerGroups = select(".stagger-in");
    const serviceGrid = select(".service-grid")[0];
    const serviceCardStages = Array.from(select(".service-card-stage"));
    const serviceCardShells = Array.from(select(".service-card-shell"));
    const isDesktopServices = window.matchMedia("(min-width: 1051px)").matches;
    const mandalaTargetScale = mandalaWrap
      ? Number.parseFloat(getComputedStyle(mandalaWrap).getPropertyValue("--hero-mandala-scale")) || 1.4
      : 1.4;
    const mandalaStartScale = Math.max(mandalaTargetScale - 0.1, 0.84);

    const setServiceCardsToState = (stateMap) => {
      serviceCardStages.forEach((card) => {
        const position = card.dataset.serviceCard;
        const nextState = stateMap[position];
        if (!nextState) {
          return;
        }

        gsap.set(card, {
          ...nextState,
          force3D: true,
        });
      });
    };

    const clearServiceCardInlineState = () => {
      gsap.set(serviceCardStages, {
        clearProps: "x,transform,transformOrigin,opacity,visibility,willChange",
      });
      gsap.set(serviceCardShells, { clearProps: "zIndex" });
    };

    gsap.set([".hero-image", ".mandala-wrap", ".mandala-core-svg"], {
      transformOrigin: "50% 50%",
    });

    if (prefersReducedMotion) {
      gsap.set(heroItems, { autoAlpha: 1, y: 0 });
      gsap.set(revealSections, { autoAlpha: 1, y: 0 });
      gsap.set(".stagger-item", { autoAlpha: 1, y: 0 });
      gsap.set(".mandala-wrap", {
        autoAlpha: 1,
        scale: mandalaTargetScale,
        clearProps: "clipPath,willChange",
      });
      gsap.set(".mandala-outer-shift, .mandala-core-svg", {
        autoAlpha: 1,
        scale: 1,
        clearProps: "clipPath,willChange",
      });
      if (isDesktopServices) {
        setServiceCardsToState(SERVICE_CARD_FINAL_STATES);
        gsap.set(serviceCardShells, { clearProps: "zIndex" });
      } else {
        clearServiceCardInlineState();
      }
      return;
    }

    gsap.from(heroItems, {
      autoAlpha: 0,
      y: 28,
      duration: 0.85,
      stagger: 0.11,
      ease: "power2.out",
      delay: 0.08,
      overwrite: "auto",
    });

    if (hero && heroImage) {
      gsap.to(heroImage, {
        scale: 1.04,
        yPercent: 4,
        ease: "none",
        force3D: true,
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "bottom top",
          scrub: 0.35,
          invalidateOnRefresh: true,
        },
      });
    }

    if (nav && !isMobileNav) {
      gsap.to(nav, {
        y: -2,
        scale: 0.985,
        transformOrigin: "top center",
        boxShadow: "0 14px 28px rgba(26,32,24,0.22)",
        background:
          "linear-gradient(180deg, rgba(69, 83, 67, 0.74) 0%, rgba(51, 62, 50, 0.46) 100%)",
        ease: "power2.out",
        force3D: true,
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "top+=220 top",
          scrub: 0.25,
        },
      });
    }

    if (navBrandInner && !isMobileNav) {
      gsap.to(navBrandInner, {
        scale: 0.82,
        transformOrigin: "center center",
        ease: "power2.out",
        force3D: true,
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "top+=220 top",
          scrub: 0.25,
        },
      });
    }

    if (navBrandImage && !isMobileNav) {
      gsap.to(navBrandImage, {
        scale: 0.82,
        transformOrigin: "center center",
        ease: "power2.out",
        force3D: true,
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "top+=220 top",
          scrub: 0.25,
        },
      });
    }

    if (navBrandMeta && !isMobileNav) {
      gsap.to(navBrandMeta, {
        scale: 0.92,
        transformOrigin: "left center",
        autoAlpha: 0.92,
        ease: "power2.out",
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "top+=220 top",
          scrub: 0.25,
        },
      });
    }

    if (navLinks && !isMobileNav) {
      gsap.to(navLinks, {
        scale: 0.92,
        transformOrigin: "center center",
        ease: "power2.out",
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "top+=220 top",
          scrub: 0.25,
        },
      });
    }

    if (navCta && !isMobileNav) {
      gsap.to(navCta, {
        scale: 0.94,
        transformOrigin: "center center",
        ease: "power2.out",
        force3D: true,
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "top+=220 top",
          scrub: 0.25,
        },
      });
    }

    revealSections.forEach((section) => {
      gsap.from(section, {
        autoAlpha: 0,
        y: 44,
        duration: 0.72,
        ease: "power2.out",
        overwrite: "auto",
        scrollTrigger: {
          trigger: section,
          start: "top 86%",
          once: true,
        },
      });
    });

    staggerGroups.forEach((group) => {
      const children = group.querySelectorAll(".stagger-item");
      if (!children.length) {
        return;
      }

      gsap.from(children, {
        autoAlpha: 0,
        y: 26,
        duration: 0.62,
        stagger: 0.1,
        ease: "power2.out",
        overwrite: "auto",
        scrollTrigger: {
          trigger: group,
          start: "top 82%",
          once: true,
        },
      });
    });

    if (serviceGrid && serviceCardStages.length === 3) {
      if (isDesktopServices) {
        const leftCard = serviceCardStages.find((card) => card.dataset.serviceCard === "left");
        const centerCard = serviceCardStages.find((card) => card.dataset.serviceCard === "center");
        const rightCard = serviceCardStages.find((card) => card.dataset.serviceCard === "right");
        const leftShell = leftCard?.closest(".service-card-shell");
        const centerShell = centerCard?.closest(".service-card-shell");
        const rightShell = rightCard?.closest(".service-card-shell");

        if (leftCard && centerCard && rightCard && leftShell && centerShell && rightShell) {
          const setFoldedShellOrder = () => {
            gsap.set(centerShell, { zIndex: 3 });
            gsap.set([leftShell, rightShell], { zIndex: 5 });
          };

          const setFinalShellOrder = () => {
            gsap.set(centerShell, { zIndex: 3 });
            gsap.set([leftShell, rightShell], { zIndex: 1 });
          };

          const setFoldedServiceCards = () => {
            setFoldedShellOrder();
            gsap.set(centerCard, {
              ...SERVICE_CARD_FOLDED_STATES.center,
              force3D: true,
            });
            gsap.set(leftCard, {
              ...SERVICE_CARD_FOLDED_STATES.left,
              x: getServiceCardFoldOffset(leftCard, centerCard, "left"),
              force3D: true,
            });
            gsap.set(rightCard, {
              ...SERVICE_CARD_FOLDED_STATES.right,
              x: getServiceCardFoldOffset(rightCard, centerCard, "right"),
              force3D: true,
            });
            gsap.set(serviceCardStages, { willChange: "transform,opacity" });
          };

          const serviceCardsTimeline = gsap
            .timeline({
              paused: true,
              defaults: {
                ease: "power3.out",
                overwrite: "auto",
              },
              onComplete: () => {
                setFinalShellOrder();
                gsap.set(serviceCardStages, { clearProps: "willChange" });
              },
            })
            .to(
              rightCard,
              {
                ...SERVICE_CARD_FINAL_STATES.right,
                x: 0,
                duration: 1.28,
                ease: "power2.inOut",
              },
              0,
            )
            .to(
              centerCard,
              {
                ...SERVICE_CARD_FINAL_STATES.center,
                duration: 0.94,
                ease: "power2.out",
              },
              0.18,
            )
            .to(
              leftCard,
              {
                ...SERVICE_CARD_FINAL_STATES.left,
                x: 0,
                duration: 1.28,
                ease: "power2.inOut",
              },
              0.3,
            )
            .set(serviceCardStages, { clearProps: "willChange" });

          const playServiceCards = () => {
            serviceCardsTimeline.pause(0);
            setFoldedServiceCards();
            serviceCardsTimeline.play(0);
          };

          setFinalShellOrder();
          setServiceCardsToState(SERVICE_CARD_FINAL_STATES);

          ScrollTrigger.create({
            trigger: serviceGrid,
            start: "top 74%",
            once: true,
            onEnter: playServiceCards,
          });

          window.addEventListener("ether:services-unfold-test", playServiceCards);
          cleanupFns.push(() => {
            window.removeEventListener("ether:services-unfold-test", playServiceCards);
          });
        }
      } else {
        clearServiceCardInlineState();
      }
    }

    gsap.set(".mandala-wrap, .mandala-outer-shift, .mandala-core-svg", {
      willChange: "transform,opacity",
    });
    gsap.set(".mandala-outer-shift", { autoAlpha: 0, scale: 0.97 });
    gsap.set(".mandala-core-svg", { autoAlpha: 0, scale: 0.92 });

    const mandalaIntro = gsap.timeline({ delay: 0.06 });
    mandalaIntro
      .fromTo(
        ".mandala-wrap",
        { autoAlpha: 0, scale: mandalaStartScale },
        { autoAlpha: 1, scale: mandalaTargetScale, duration: 0.88, ease: "power2.out" },
      )
      .to(
        ".mandala-outer-shift",
        {
          autoAlpha: 1,
          scale: 1,
          duration: 0.95,
          stagger: 0.06,
          ease: "power2.out",
        },
        "<0.06",
      )
      .to(
        ".mandala-core-svg",
        { autoAlpha: 1, scale: 1, duration: 0.68, ease: "power2.out" },
        "-=0.45",
      )
      .set(".mandala-wrap, .mandala-outer-shift, .mandala-core-svg", {
        clearProps: "willChange",
      });
  }, rootElement);

  return () => {
    cleanupFns.forEach((cleanup) => cleanup());
    context.revert();
  };
}

export function syncFooterMandalaSize(footerElement) {
  if (!footerElement) {
    return undefined;
  }

  const setFooterMandalaSize = () => {
    footerElement.style.setProperty("--footer-mandala-size", `${footerElement.offsetHeight * 2}px`);
  };

  setFooterMandalaSize();

  const observer = new ResizeObserver(setFooterMandalaSize);
  observer.observe(footerElement);

  return () => observer.disconnect();
}

export function createLogoIntroAnimation({
  overlay,
  panel,
  host1,
  host1Clipped,
  host2,
  host3,
  hostFinal,
  mergeTarget,
  onComplete,
}) {
  const svg1 = host1?.querySelector("svg");
  const svg1Clipped = host1Clipped?.querySelector("svg");
  const svg2 = host2?.querySelector("svg");
  const svg3 = host3?.querySelector("svg");
  const svgFinal = hostFinal?.querySelector("svg");
  const navElement = mergeTarget?.closest(".nav");
  const mergeTargetInner = mergeTarget?.querySelector(".brand-mark-inner");
  const mergeTargetLogo = mergeTargetInner?.querySelector("img");

  if (!overlay || !panel || !svg1 || !svg1Clipped || !svg2 || !svg3 || !svgFinal) {
    return undefined;
  }

  [svg1, svg1Clipped, svg2, svg3, svgFinal].forEach((svg, index) => {
    svg.classList.add("logo-vector");
    if (index === 4) {
      svg.setAttribute("role", "img");
      svg.setAttribute("aria-label", "Ether Tarot and Theta Healing logo");
    }
  });

  gsap.set(overlay, { autoAlpha: 1 });
  gsap.set(overlay, { zIndex: 260 });
  gsap.set(panel, { zIndex: 260 });
  gsap.set(panel, { autoAlpha: 0, scale: 0.96, y: 24 });
  gsap.set(host1Clipped, { autoAlpha: 0 });
  gsap.set(host2, { autoAlpha: 0 });
  gsap.set(host3, { autoAlpha: 0 });
  gsap.set(hostFinal, { autoAlpha: 0, display: "flex" });
  gsap.set(panel, { filter: "none" });
  gsap.set(navElement, { autoAlpha: 0, visibility: "hidden" });
  gsap.set(mergeTarget, { autoAlpha: 0 });
  gsap.set(mergeTargetInner, { autoAlpha: 0 });
  gsap.set(mergeTargetLogo, { autoAlpha: 0 });

  const previousOverflow = document.body.style.overflow;
  document.body.style.overflow = "hidden";

  const STROKE_DURATION = 30.8;
  const DRAWING_COMPLETE_TIME = 2.67;
  const STAGGER_DELAY = 0.18;
  const STROKE_WIDTH = 0.35;
  const timelineOffset = STROKE_DURATION - DRAWING_COMPLETE_TIME;

  const drawableShapes1 = collectDrawableShapes(svg1);
  const dashShapes1 = [];
  const fadeShapes1 = [];

  drawableShapes1.forEach((shape) => {
    const originalFill = shape.getAttribute("fill") || "";
    const originalStroke = shape.getAttribute("stroke") || "";
    const originalStrokeWidth = shape.getAttribute("stroke-width") || "";

    shape.setAttribute("data-original-fill", originalFill);
    shape.setAttribute("data-original-stroke", originalStroke);
    shape.setAttribute("data-original-stroke-width", originalStrokeWidth);

    const strokeColor = originalStroke && originalStroke !== "none" ? originalStroke : "#6d765f";
    shape.setAttribute("fill", "none");
    shape.setAttribute("stroke", strokeColor);
    shape.setAttribute("stroke-width", STROKE_WIDTH);
    shape.setAttribute("stroke-linecap", "round");
    shape.setAttribute("stroke-linejoin", "round");

    try {
      const length = shape.getTotalLength();
      if (!length || Number.isNaN(length)) {
        fadeShapes1.push(shape);
        return;
      }

      shape.style.strokeDasharray = `${length}`;
      shape.style.strokeDashoffset = `${length}`;
      dashShapes1.push(shape);
    } catch {
      fadeShapes1.push(shape);
    }
  });

  const timeline = gsap.timeline({
    defaults: { ease: "power2.out" },
  });

  timeline.fromTo(
    panel,
    { autoAlpha: 0, scale: 0.96, y: 24 },
    { autoAlpha: 1, scale: 1, y: 0, duration: 0.72, ease: "power3.out" },
  );

  timeline
    .fromTo(
      host1,
      { autoAlpha: 0, scale: 0.95 },
      { autoAlpha: 1, scale: 1, duration: 0.6, ease: "power3.out" },
      "-=0.25",
    )
    .fromTo(
      host1Clipped,
      { scale: 0.95 },
      { scale: 1, duration: 0.6, ease: "power3.out" },
      "-=0.6",
    );

  if (dashShapes1.length) {
    timeline.to(
      dashShapes1,
      {
        strokeDashoffset: 0,
        duration: STROKE_DURATION,
        stagger: {
          each: STAGGER_DELAY,
          from: "random",
        },
        ease: "power1.inOut",
      },
      "-=0.3",
    );
  }

  if (fadeShapes1.length) {
    timeline.fromTo(
      fadeShapes1,
      { autoAlpha: 0 },
      {
        autoAlpha: 1,
        duration: 0.5,
        stagger: {
          each: 0.01,
          from: "random",
        },
        ease: "power2.out",
      },
      "-=1.2",
    );
  }

  timeline.add("drawingComplete", `-=${timelineOffset}`);

  timeline
    .to(host1, { autoAlpha: 0, duration: 1.5, ease: "power2.inOut" }, "drawingComplete")
    .fromTo(
      host1Clipped,
      { autoAlpha: 0 },
      { autoAlpha: 1, duration: 1.5, ease: "power2.inOut" },
      "drawingComplete",
    );

  timeline.fromTo(
    host2,
    { autoAlpha: 1, clipPath: "inset(0 100% 0 0)" },
    { clipPath: "inset(0 0% 0 0)", duration: 2, ease: "power2.out" },
    "drawingComplete+=0.3",
  );

  timeline.fromTo(
    host3,
    { autoAlpha: 0 },
    { autoAlpha: 1, duration: 2, ease: "power2.out" },
    "drawingComplete+=0.8",
  );

  const canMerge = mergeTarget && mergeTargetInner;

  if (canMerge) {
    const panelBounds = panel.getBoundingClientRect();
    const targetLogo = mergeTargetInner.querySelector("img") || mergeTargetInner;
    const targetBounds = targetLogo.getBoundingClientRect();
    const targetYOffset = 24;
    const deltaX = targetBounds.left + targetBounds.width / 2 - (panelBounds.left + panelBounds.width / 2);
    const deltaY = targetBounds.top + targetBounds.height / 2 + targetYOffset - (panelBounds.top + panelBounds.height / 2);
    const targetScale = targetBounds.width / panelBounds.width;

    timeline
      .call(() => {
        overlay.style.background = "transparent";
      }, null, "drawingComplete+=3")
      .set(navElement, { autoAlpha: 1, visibility: "visible" }, "drawingComplete+=3")
      .set(navElement, { backdropFilter: "none", WebkitBackdropFilter: "none" }, "drawingComplete+=3")
      .to(mergeTarget, { autoAlpha: 1, duration: 0.12, ease: "none" }, "drawingComplete+=3")
      .to(mergeTargetInner, { autoAlpha: 1, duration: 0.12, ease: "none" }, "drawingComplete+=3")
      .to(
        panel,
        {
          x: deltaX,
          y: deltaY,
          scale: targetScale,
          duration: 1,
          ease: "power2.inOut",
        },
        "drawingComplete+=3.06",
      )
      .to(
        panel,
        {
          filter:
            "brightness(0) saturate(100%) invert(92%) sepia(10%) saturate(206%) hue-rotate(338deg) brightness(99%) contrast(92%)",
          duration: 0.78,
          ease: "power1.inOut",
        },
        "drawingComplete+=3.1",
      )
      .set(hostFinal, { autoAlpha: 0 }, "drawingComplete+=4.01")
      .set(host1Clipped, { autoAlpha: 1 }, "drawingComplete+=4.02")
      .set(host2, { autoAlpha: 1 }, "drawingComplete+=4.02")
      .set(host3, { autoAlpha: 1 }, "drawingComplete+=4.02")
      .set(mergeTargetLogo, { autoAlpha: 0 }, "drawingComplete+=4.01")
      .call(() => {
        const travelingContainer = panel.querySelector(".logo-vector-container");
        if (!travelingContainer || !mergeTargetInner) {
          return;
        }

        mergeTargetInner.innerHTML = "";
        mergeTargetInner.appendChild(travelingContainer);

        Object.assign(travelingContainer.style, {
          width: "6.6rem",
          maxWidth: "none",
          height: "4.2rem",
          position: "relative",
          filter:
            "brightness(0) saturate(100%) invert(92%) sepia(10%) saturate(206%) hue-rotate(338deg) brightness(99%) contrast(92%) drop-shadow(0 3px 8px rgba(20, 24, 18, 0.18))",
        });
      }, null, "drawingComplete+=4.02")
      .set(panel, { autoAlpha: 0, zIndex: 40, clearProps: "x,y,scale,filter" }, "drawingComplete+=4.03")
      .set(navElement, { clearProps: "backdropFilter,WebkitBackdropFilter" }, "drawingComplete+=4.08")
      .call(() => {
        overlay.style.pointerEvents = "none";
      }, null, "drawingComplete+=4.02");
  } else {
    timeline
      .to(
        panel,
        {
          autoAlpha: 0,
          y: -20,
          duration: 0.55,
          ease: "power2.inOut",
        },
        "drawingComplete+=3",
      )
      .to(overlay, { autoAlpha: 0, duration: 0.45 }, "drawingComplete+=3.4");
  }

  timeline
    .call(() => {
      document.body.style.overflow = previousOverflow;
      onComplete?.();
    }, null, canMerge ? "drawingComplete+=4.2" : "drawingComplete+=3.9");

  return () => {
    timeline.kill();
    document.body.style.overflow = previousOverflow;
  };
}

export function createTarotCarouselAnimation({
  cardsElement,
  dragProxy,
  nextButton,
  prevButton,
  cardCount,
  onActiveIndexChange,
}) {
  if (!cardsElement || !dragProxy || !cardCount) {
    return undefined;
  }

  const cardElements = Array.from(cardsElement.querySelectorAll("li"));
  if (!cardElements.length) {
    return undefined;
  }

  const spacing = 0.12;
  let offsetTween;

  gsap.set(cardElements, {
    xPercent: 400,
    opacity: 0,
    scale: 0,
    force3D: true,
    willChange: "transform,opacity",
  });

  const animateFunc = (element) =>
    gsap
      .timeline()
      .fromTo(
        element,
        { scale: 0, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          zIndex: 100,
          duration: 0.5,
          yoyo: true,
          repeat: 1,
          ease: "power1.in",
          immediateRender: false,
          overwrite: "auto",
        },
      )
      .fromTo(
        element,
        { xPercent: 400 },
        {
          xPercent: -400,
          duration: 1,
          ease: "none",
          immediateRender: false,
          overwrite: "auto",
        },
        0,
      );

  const seamlessLoop = buildSeamlessLoop(cardElements, spacing, animateFunc);
  const playhead = { offset: 0 };
  const wrapTime = gsap.utils.wrap(0, seamlessLoop.duration());
  const activeIndexRef = { current: 0 };

  const updateActiveFromOffset = (offset) => {
    const rawIndex = Math.round(offset / spacing);
    const nextIndex = ((rawIndex % cardCount) + cardCount) % cardCount;
    if (nextIndex !== activeIndexRef.current) {
      activeIndexRef.current = nextIndex;
      onActiveIndexChange(nextIndex);
    }
  };

  const render = () => {
    seamlessLoop.time(wrapTime(playhead.offset));
    updateActiveFromOffset(playhead.offset);
  };

  const animateTo = (offset) => {
    offsetTween?.kill();
    offsetTween = gsap.to(playhead, {
      offset,
      duration: 0.44,
      ease: "power2.out",
      overwrite: true,
      onUpdate: render,
    });
  };

  const handleNext = () => animateTo(playhead.offset + spacing);
  const handlePrev = () => animateTo(playhead.offset - spacing);

  nextButton?.addEventListener("click", handleNext);
  prevButton?.addEventListener("click", handlePrev);

  const draggableInstance = Draggable.create(dragProxy, {
    type: "x",
    trigger: cardsElement,
    onPress() {
      this.startOffset = playhead.offset;
    },
    onDrag() {
      playhead.offset = this.startOffset + (this.startX - this.x) * 0.001;
      render();
    },
  });

  render();

  return () => {
    offsetTween?.kill();
    seamlessLoop.kill();
    nextButton?.removeEventListener("click", handleNext);
    prevButton?.removeEventListener("click", handlePrev);
    draggableInstance[0]?.kill();
    gsap.set(cardElements, { clearProps: "willChange" });
  };
}
