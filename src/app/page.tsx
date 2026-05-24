import { Hero } from "@/components/home/Hero";
import { Counters } from "@/components/home/Counters";
import { Introduction } from "@/components/home/Introduction";
import { EmergencySection } from "@/components/home/EmergencySection";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { ServicesGrid } from "@/components/home/ServicesGrid";
import { SpecialistsSection } from "@/components/home/SpecialistsSection";
import { Testimonials } from "@/components/home/Testimonials";
import { AppointmentForm } from "@/components/home/AppointmentForm";
import { HealthTools } from "@/components/home/HealthTools";
import { FAQSection } from "@/components/home/FAQSection";
import { MapSection } from "@/components/home/MapSection";
import { ContactCTA } from "@/components/home/ContactCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Counters />
      <Introduction />
      <ServicesGrid limit={6} />
      <EmergencySection />
      <WhyChooseUs />
      <SpecialistsSection />
      <HealthTools />
      <Testimonials limit={3} />
      <AppointmentForm />
      <FAQSection />
      <MapSection />
      <ContactCTA />
    </>
  );
}
