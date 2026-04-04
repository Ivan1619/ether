import { useEffect, useState } from "react";
import DesktopHeroSection from "./DesktopHeroSection";
import MobileHeroSection from "./MobileHeroSection";

const MOBILE_HERO_QUERY = "(max-width: 900px)";

export default function HeroSection() {
  const [isMobileHero, setIsMobileHero] = useState(() => {
    if (typeof window === "undefined") {
      return false;
    }

    return window.matchMedia(MOBILE_HERO_QUERY).matches;
  });

  useEffect(() => {
    const mediaQuery = window.matchMedia(MOBILE_HERO_QUERY);
    const handleChange = (event) => setIsMobileHero(event.matches);

    setIsMobileHero(mediaQuery.matches);

    if (typeof mediaQuery.addEventListener === "function") {
      mediaQuery.addEventListener("change", handleChange);
      return () => mediaQuery.removeEventListener("change", handleChange);
    }

    mediaQuery.addListener(handleChange);
    return () => mediaQuery.removeListener(handleChange);
  }, []);

  return isMobileHero ? <MobileHeroSection /> : <DesktopHeroSection />;
}
