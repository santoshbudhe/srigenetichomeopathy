import { ArrowRight, Award, UsersRound } from "lucide-react";
import { doctor } from "../data/siteData";

type AboutDoctorSectionProps = {
  onReadMore: () => void;
};

export function AboutDoctorSection({ onReadMore }: AboutDoctorSectionProps) {
  return (
    <section id="meet-dr-rao" className="section-shell py-2 md:py-3" aria-labelledby="doctor-heading">
      <div className="about-card hidden items-center gap-4 rounded-soft border border-borderLight bg-white/82 p-4 shadow-card md:grid md:grid-cols-[1fr_auto] md:p-5">
        <div>
          <h2 id="doctor-heading" className="section-title doctor-title text-left">{`Meet ${doctor.name}`}</h2>
          <div className="mt-3 flex flex-wrap gap-4">
            <span className="stat-pill"><Award size={28} /> <b>{doctor.experience}</b> Years of Experience</span>
            <span className="stat-pill"><UsersRound size={28} /> <b>{doctor.patientsSupported}</b> Patients Supported</span>
          </div>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-[#333] md:text-[15px]">{doctor.summary}</p>
        </div>
        <button type="button" onClick={onReadMore} className="read-more-button inline-flex items-center justify-center gap-2 rounded-lg bg-purple-primary px-6 py-3 text-sm font-semibold text-white hover:bg-purple-dark focus:outline-none focus:ring-2 focus:ring-purple-primary">
          Read More <ArrowRight size={16} />
        </button>
      </div>

      <div className="about-card-mobile md:hidden">
        <img src={doctor.image} alt={doctor.name} className="about-card-mobile-photo" />
        <div className="about-card-mobile-heading">
          <p>Meet Our Expert</p>
          <h2>{doctor.name}</h2>
          <span>{doctor.qualification}</span>
        </div>
        <div className="about-card-mobile-stats">
          <span>
            <Award size={26} />
            <b>{doctor.experience}</b>
            <small>Years of Experience</small>
          </span>
          <span>
            <UsersRound size={26} />
            <b>{doctor.patientsSupported}</b>
            <small>Patients Supported</small>
          </span>
        </div>
        <p className="about-card-mobile-summary">{doctor.summary}</p>
        <button type="button" onClick={onReadMore} className="about-card-mobile-button">
          Read More <ArrowRight size={16} />
        </button>
      </div>
    </section>
  );
}
