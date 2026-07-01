import { ArrowLeft, ArrowRight } from "lucide-react";
import { clinicBenefits } from "../data/siteData";
import { Dots } from "./TreatmentsSection";

export function BenefitsSection() {
  return (
    <section className="section-shell py-2 md:py-3" aria-labelledby="benefits-heading">
      <h2 id="benefits-heading" className="section-title text-center">Why Patients Choose Us</h2>
      <div className="relative mt-4">
        <button type="button" aria-label="Previous benefits" className="carousel-arrow left-0 hidden md:inline-flex">
          <ArrowLeft size={20} />
        </button>
        <div className="scroll-row gap-4 px-2 md:px-8">
          {clinicBenefits.map(({ title, text, icon: Icon }, index) => (
            <article key={title} className="scroll-card min-w-[230px] flex-[0_0_72%] gap-4 rounded-xl border border-borderLight bg-white/88 p-4 shadow-card md:flex-1">
              <span className={`grid h-14 w-14 shrink-0 place-items-center rounded-full text-white ${index % 2 === 0 ? "bg-green-success" : "bg-purple-primary"}`}>
                <Icon size={26} />
              </span>
              <span>
                <h3 className="font-bold leading-tight">{title}</h3>
                <p className="mt-2 text-sm leading-5">{text}</p>
              </span>
            </article>
          ))}
        </div>
        <button type="button" aria-label="Next benefits" className="carousel-arrow right-0 hidden md:inline-flex">
          <ArrowRight size={20} />
        </button>
      </div>
      <Dots count={4} active={0} />
    </section>
  );
}
