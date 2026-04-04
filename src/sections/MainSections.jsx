import AboutSection from "./AboutSection";
import BlogSection from "./BlogSection";
import ContactSection from "./ContactSection";
import FaqSection from "./FaqSection";
import JourneySection from "./JourneySection";
import ServicesSection from "./ServicesSection";

export default function MainSections() {
  return (
    <main className="[&>section]:relative [&>section]:px-[clamp(1rem,4.5vw,4rem)] [&>section]:py-[clamp(3.5rem,8vw,4.5rem)]">
      <ServicesSection />
      <AboutSection />
      <JourneySection />
      <BlogSection />
      <FaqSection />
      <ContactSection />
    </main>
  );
}
