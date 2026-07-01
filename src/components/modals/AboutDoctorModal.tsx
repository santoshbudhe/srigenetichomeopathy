import { Award, GraduationCap, HeartHandshake, MonitorCheck, UsersRound } from "lucide-react";
import type { ReactNode } from "react";
import { clinicBenefits, doctor, siteSettings, treatmentCategories } from "../../data/siteData";
import { CtaButton } from "../Button";
import { ModalFrame } from "./ModalFrame";

type AboutDoctorModalProps = {
  open: boolean;
  onClose: () => void;
};

export function AboutDoctorModal({ open, onClose }: AboutDoctorModalProps) {
  return (
    <ModalFrame open={open} onClose={onClose} label="About Dr. Rao">
      <div className="modal-ornament px-4 pb-0 md:px-10">
        <section className="about-modal-intro grid gap-8 pb-8 pt-6 md:grid-cols-[1.15fr_0.85fr] md:items-start">
          <div className="grid gap-6 sm:grid-cols-[170px_minmax(0,1fr)] sm:items-start">
            <img
              src={doctor.image}
              alt={doctor.name}
              className="mx-auto aspect-[4/5] w-40 rounded-soft border border-borderLight bg-white object-cover shadow-card sm:mx-0 sm:w-full"
            />
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-green-natural">About</p>
              <h2 className="mt-2 text-3xl font-bold text-purple-primary md:text-5xl">{doctor.name}</h2>
              <p className="mt-4 text-xl font-bold text-purple-primary">BHMS</p>
              <p className="mt-4 text-2xl font-semibold text-green-natural">25+ Years of Homeopathic Practice</p>
              <p className="mt-3 font-serif text-2xl font-bold italic">Strengthening Health Naturally</p>
              <div className="mt-8 grid grid-cols-3 gap-3 text-sm sm:col-span-2">
                <MiniStat icon={Award} label="Years of Experience" value="25+" />
                <MiniStat icon={UsersRound} label="Patients Supported" value="50,000+" />
                <MiniStat icon={GraduationCap} label="Qualified Practitioner" value="BHMS" />
              </div>
            </div>
          </div>
          <article className="rounded-soft bg-white/80 p-6 shadow-card">
            <h3 className="text-2xl font-bold text-purple-primary">A Journey of Compassionate Care</h3>
            <p className="mt-5 leading-7 text-[#333]">{doctor.summary}</p>
            <p className="mt-5 leading-7 text-[#333]">{doctor.biography}</p>
          </article>
        </section>

        <section className="grid gap-5 md:grid-cols-3">
          <InfoPanel title="Areas of Expertise">
            <div className="grid gap-5 sm:grid-cols-2">
              {treatmentCategories.map(({ title, shortDescription, icon: Icon }) => (
                <IconLine key={title} icon={Icon} title={title} text={shortDescription} />
              ))}
            </div>
          </InfoPanel>
          <InfoPanel title="Our Treatment Philosophy">
            <div className="grid gap-6">
              {["Listen", "Understand", "Support", "Positive Outlook"].map((title, index) => (
                <IconLine key={title} icon={[HeartHandshake, MonitorCheck, UsersRound, Award][index]} title={title} text={clinicBenefits[index % clinicBenefits.length].text} />
              ))}
            </div>
          </InfoPanel>
          <InfoPanel title="What You Can Expect">
            <div className="grid gap-6">
              {clinicBenefits.map(({ title, text, icon }) => <IconLine key={title} icon={icon} title={title} text={text} />)}
            </div>
          </InfoPanel>
        </section>

        <section className="mt-6 grid gap-4 rounded-soft border border-borderLight bg-white/85 p-4 shadow-card md:grid-cols-3">
          <InfoSummary title="Consultation Timings" text={`${siteSettings.timings.morning}\n${siteSettings.timings.evening}\nDays Open: ${siteSettings.daysOpen}`} />
          <InfoSummary title="Clinic Location" text={`${siteSettings.address}\nCity: ${siteSettings.city}`} />
          <InfoSummary title="Consultation Options" text="In-Clinic Consultation\nOnline Consultation" />
        </section>

        <section className="mt-6 -mx-4 flex flex-col items-center gap-4 bg-purple-dark px-4 py-6 text-white md:-mx-10 md:flex-row md:justify-center">
          <h3 className="text-2xl font-bold">Have Questions? We're Here to Help.</h3>
          <CtaButton variant="call" className="w-full max-w-xs border border-white/50" />
          <CtaButton variant="whatsapp" className="w-full max-w-xs" />
        </section>
      </div>
    </ModalFrame>
  );
}

function InfoPanel({ title, children }: { title: string; children: ReactNode }) {
  return (
    <article className="rounded-soft border border-borderLight bg-white/80 p-5 shadow-card">
      <h3 className="mb-6 text-center text-2xl font-bold text-purple-primary">{title}</h3>
      {children}
    </article>
  );
}

function MiniStat({ icon: Icon, value, label }: { icon: React.ComponentType<{ size?: number; className?: string }>; value: string; label: string }) {
  return (
    <span className="flex flex-col items-center text-center">
      <Icon className="text-purple-primary" size={34} />
      <b className="mt-2 text-xl">{value}</b>
      <span>{label}</span>
    </span>
  );
}

function IconLine({ icon: Icon, title, text }: { icon: React.ComponentType<{ size?: number; className?: string }>; title: string; text: string }) {
  return (
    <div className="flex gap-4">
      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-lavender text-purple-primary">
        <Icon size={24} />
      </span>
      <span>
        <b>{title}</b>
        <p className="mt-1 text-sm leading-5 text-[#333]">{text}</p>
      </span>
    </div>
  );
}

function InfoSummary({ title, text }: { title: string; text: string }) {
  return (
    <article className="p-3">
      <h3 className="text-xl font-bold text-purple-primary">{title}</h3>
      <p className="mt-2 whitespace-pre-line leading-6">{text}</p>
    </article>
  );
}
