import { doctor, siteSettings, assets } from "../data/siteData";
import { CtaButton } from "./Button";

export function HeroSection() {
  return (
    <section className="hero-section content-container grid items-center gap-5 pb-2 pt-3 md:min-h-[270px] md:grid-cols-[0.58fr_1.25fr] md:pt-0" aria-labelledby="hero-title">
      <div className="hero-copy relative z-10 order-1">
        <p className="hero-doctor-name text-[17px] font-bold leading-tight text-purple-primary md:text-[24px]">
          {doctor.name}, <span className="text-base">{doctor.qualification}</span>
        </p>
        <div className="mt-2 flex items-center gap-3 md:gap-4">
          <strong className="text-[64px] leading-none text-purple-primary md:text-[64px]">{doctor.experience}</strong>
          <span className="hero-experience-copy text-[20px] font-semibold leading-tight md:text-[22px]">
            <span className="block">Years of</span>
            <span className="block">Homeopathic Practice</span>
          </span>
        </div>
        <h1 id="hero-title" className="hero-tagline mt-3 font-serif text-[30px] font-bold italic leading-tight text-green-natural md:text-[31px]">
          {siteSettings.tagline}
        </h1>
        <svg className="hero-flourish" viewBox="0 0 112 14" aria-hidden="true">
          <path d="M1 7h39m31 0h40" fill="none" stroke="currentColor" strokeWidth="1.4" />
          <path d="M48 7c4-7 12-7 16 0-4 7-12 7-16 0Z" fill="none" stroke="currentColor" strokeWidth="1.3" />
          <circle cx="56" cy="7" r="2.4" fill="currentColor" />
        </svg>
        <div className="hero-actions mt-5 flex flex-wrap gap-3">
          <CtaButton variant="call" />
          <CtaButton variant="whatsapp" />
        </div>
      </div>

      <picture className="hero-picture order-2 overflow-hidden rounded-b-large md:rounded-none">
        <source media="(max-width: 767px)" srcSet={assets.heroMobile} />
        <img
          src={assets.heroDesktop}
          alt="Homeopathy remedies near a banyan tree"
          className="h-full w-full object-cover object-center"
        />
      </picture>
    </section>
  );
}
