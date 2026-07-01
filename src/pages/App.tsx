import { useState } from "react";
import { AboutDoctorModal } from "../components/modals/AboutDoctorModal";
import { TreatmentModal } from "../components/modals/TreatmentModal";
import { HeroComposition } from "../components/HeroComposition";
import { AboutDoctorSection } from "../components/AboutDoctorSection";
import { TreatmentsSection } from "../components/TreatmentsSection";
import { ApproachSection } from "../components/ApproachSection";
import { BenefitsSection } from "../components/BenefitsSection";
import { TestimonialsSection } from "../components/TestimonialsSection";
import { ContactSection } from "../components/ContactSection";
import { Footer } from "../components/Footer";
import type { TreatmentCategory } from "../data/siteData";

export default function App() {
  const [aboutOpen, setAboutOpen] = useState(false);
  const [selectedTreatment, setSelectedTreatment] = useState<TreatmentCategory | null>(null);

  return (
    <div className="min-h-screen bg-cream text-[#1F1F1F]">
      <div id="home" className="page-ornament">
        <HeroComposition />
        <main>
          <AboutDoctorSection onReadMore={() => setAboutOpen(true)} />
          <TreatmentsSection onSelectTreatment={setSelectedTreatment} />
          <ApproachSection />
          <BenefitsSection />
          <TestimonialsSection />
          <ContactSection />
        </main>
      </div>
      <Footer />
      <AboutDoctorModal open={aboutOpen} onClose={() => setAboutOpen(false)} />
      <TreatmentModal treatment={selectedTreatment} onClose={() => setSelectedTreatment(null)} />
    </div>
  );
}
