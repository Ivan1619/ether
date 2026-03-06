import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  createMainPageAnimations,
  syncFooterMandalaSize,
} from "./animations/siteAnimations";
import LogoIntro from "./components/LogoIntro";
import FooterSection from "./sections/FooterSection";
import HeroSection from "./sections/HeroSection";
import MainSections from "./sections/MainSections";

export default function App() {
  const rootRef = useRef(null);
  const [introDone, setIntroDone] = useState(false);
  const handleIntroComplete = useCallback(() => {
    setIntroDone(true);
  }, []);

  useLayoutEffect(() => {
    if (!introDone) {
      return undefined;
    }

    return createMainPageAnimations(rootRef.current);
  }, [introDone]);

  useEffect(() => {
    if (!introDone) {
      return undefined;
    }

    const footer = rootRef.current?.querySelector(".footer");
    return syncFooterMandalaSize(footer);
  }, [introDone]);

  return (
    <div
      className={`site-shell relative z-[1] ${introDone ? "is-ready" : "is-loading h-screen overflow-hidden"}`}
      ref={rootRef}
    >
      <LogoIntro onComplete={handleIntroComplete} />
      <HeroSection />
      <MainSections />
      <FooterSection />
    </div>
  );
}
