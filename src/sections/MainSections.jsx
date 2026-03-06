import AboutSection from "./AboutSection";
import BlogSection from "./BlogSection";
import ContactSection from "./ContactSection";
import FaqSection from "./FaqSection";
import JourneySection from "./JourneySection";
import ServicesSection from "./ServicesSection";

export default function MainSections() {
  return (
    <main className="[&>section]:relative [&>section]:isolate [&>section]:px-[clamp(1.5rem,5vw,4rem)] [&>section]:py-[4.5rem]">
      <ServicesSection />
      <AboutSection />
      <JourneySection />
      <BlogSection />
      <FaqSection />
      <ContactSection />
    </main>
  );
}
