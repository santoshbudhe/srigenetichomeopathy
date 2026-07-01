import { ArrowLeft, ArrowRight } from "lucide-react";
import { treatmentCategories, type TreatmentCategory } from "../data/siteData";

type TreatmentsSectionProps = {
  onSelectTreatment: (treatment: TreatmentCategory) => void;
};

export function TreatmentsSection({ onSelectTreatment }: TreatmentsSectionProps) {
  return (
    <section id="treatments" className="treatments-section section-shell py-2 md:py-3" aria-labelledby="treatments-heading">
      <div className="treatments-heading relative z-[1] text-center">
        <h2 id="treatments-heading" className="section-title">Find the Right Treatment</h2>
        <p className="mt-1 text-sm md:text-base">Comprehensive care for a wide range of health concerns</p>
      </div>

      <div className="treatments-stage relative z-[1] mt-4">
        <button type="button" aria-label="Previous treatments" className="carousel-arrow left-0 hidden md:inline-flex">
          <ArrowLeft size={20} />
        </button>
        <div className="scroll-row treatments-row gap-4 px-2 md:px-10">
          {treatmentCategories.map((treatment) => {
            const Icon = treatment.icon;
            return (
              <button
                type="button"
                key={treatment.id}
                onClick={() => onSelectTreatment(treatment)}
                className="scroll-card treatment-card overflow-hidden rounded-xl border border-borderLight bg-white/90 p-0 text-left shadow-card transition hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-purple-primary"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img src={treatment.image} alt={`${treatment.title} treatment`} loading="lazy" className="h-full w-full object-cover object-top" />
                  <span className={`absolute left-3 top-3 grid h-11 w-11 place-items-center rounded-full text-white ${treatment.accentColor === "green" ? "bg-green-success" : "bg-purple-primary"}`}>
                    <Icon size={24} />
                  </span>
                </div>
                <span className="block p-3">
                  <span className="block min-h-9 text-[13px] font-bold leading-tight md:text-[14px]">{treatment.title}</span>
                  <span className="mt-1 block min-h-14 text-[11px] leading-[1.25] text-[#333] md:text-[12px]">{treatment.shortDescription}</span>
                  <span className="mt-2 inline-flex items-center gap-2 text-[12px] font-bold text-purple-primary">
                    Learn More <ArrowRight size={15} />
                  </span>
                </span>
              </button>
            );
          })}
        </div>
        <button type="button" aria-label="Next treatments" className="carousel-arrow right-0 hidden md:inline-flex">
          <ArrowRight size={20} />
        </button>
        <Dots count={6} active={0} />
      </div>
    </section>
  );
}

export function Dots({ count, active = 0 }: { count: number; active?: number }) {
  return (
    <div className="mt-3 flex justify-center gap-2" aria-hidden="true">
      {Array.from({ length: count }).map((_, index) => (
        <span key={index} className={`h-2.5 w-2.5 rounded-full ${index === active ? "bg-purple-primary" : "bg-[#D8D8D8]"}`} />
      ))}
    </div>
  );
}
