import AboutSection from "./AboutSection";
import BlogSection from "./BlogSection";
import ContactSection from "./ContactSection";
import FaqSection from "./FaqSection";
import JourneySection from "./JourneySection";
import ServicesSection from "./ServicesSection";

export default function MainSections() {
  return (
    <main>
      <ServicesSection />
      <AboutSection />
      <JourneySection />
      <BlogSection />
      <FaqSection />
      <ContactSection />
    </main>
  );
}
