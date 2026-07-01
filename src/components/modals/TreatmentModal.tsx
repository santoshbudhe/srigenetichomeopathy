import { CheckCircle2, FilePenLine, Leaf, MapPin } from "lucide-react";
import type { ReactNode } from "react";
import type { TreatmentCategory } from "../../data/siteData";
import { siteSettings } from "../../data/siteData";
import { CtaButton } from "../Button";
import { ModalFrame } from "./ModalFrame";

type TreatmentModalProps = {
  treatment: TreatmentCategory | null;
  onClose: () => void;
};

export function TreatmentModal({ treatment, onClose }: TreatmentModalProps) {
  return (
    <ModalFrame open={Boolean(treatment)} onClose={onClose} label={`${treatment?.title ?? "Treatment"} details`}>
      {treatment && (
        <div className="modal-ornament px-4 pb-0 md:px-10">
          <section className="treatment-modal-intro grid gap-8 pb-8 pt-6 md:grid-cols-[1fr_420px] md:items-start">
            <div className="text-center md:text-left">
              <span className="inline-flex rounded-full bg-lavender px-4 py-2 text-sm font-bold text-purple-primary">Treatment Focus</span>
              <h2 className="mt-4 text-3xl font-bold text-purple-primary md:text-5xl">{treatment.modal.title}</h2>
              <p className="mt-3 font-serif text-2xl font-bold italic text-green-natural">{treatment.modal.subtitle}</p>
              <p className="mt-4 leading-7 text-[#333]">{treatment.shortDescription}</p>
            </div>
            <img src={treatment.modal.heroImage} alt={`${treatment.title} homeopathy care`} className="aspect-[16/9] w-full rounded-soft object-cover shadow-card md:aspect-[4/3]" />
          </section>

          <section className="grid gap-5 md:grid-cols-3">
            <ModalCard title="Conditions We Help With">
              <List items={treatment.modal.conditions} />
            </ModalCard>
            <ModalCard title="Our Approach">
              <List items={treatment.modal.approach} />
            </ModalCard>
            <ModalCard title="Benefits You Can Expect">
              <List items={treatment.modal.benefits} />
            </ModalCard>
          </section>

          <section className="mt-6 grid gap-4 rounded-soft border border-borderLight bg-white/85 p-4 shadow-card md:grid-cols-4">
            <Info icon={Leaf} title="Consultation Timings" text={`${siteSettings.timings.morning}\n${siteSettings.timings.evening}\nDays Open: ${siteSettings.daysOpen}`} />
            <Info icon={MapPin} title="Clinic Location" text={`${siteSettings.address}\nCity: ${siteSettings.city}`} />
            <Info icon={CheckCircle2} title="Consultation Options" text="In-Clinic Consultation\nOnline Consultation" />
            <Info icon={FilePenLine} title="What to Bring" text="Previous reports, medicines list and a brief note of concerns." />
          </section>

          <section className="mt-6 rounded-soft bg-lavender/80 p-5 text-center md:grid md:grid-cols-2 md:text-left">
            <p className="text-xl font-bold text-purple-primary">Every patient's journey is unique. We are here to support you with care, compassion and natural healing.</p>
            <p className="mt-4 text-lg md:mt-0">Have questions about your specific concern? We're here to help you on your path to wellness.</p>
          </section>

          <section className="mt-6 -mx-4 grid gap-3 bg-purple-dark px-4 py-6 text-white md:-mx-10 md:grid-cols-2 md:px-48">
            <CtaButton variant="call" className="w-full border border-white/50" />
            <CtaButton variant="whatsapp" message={treatment.modal.whatsappMessage} className="w-full" />
          </section>
          <footer className="-mx-4 bg-purple-dark px-4 pb-5 text-center text-sm text-white/85 md:-mx-10">
            Natural Healing. Holistic Care. Lasting Wellness. | Sri Genetic Homeopathy | Strengthening Health Naturally
          </footer>
        </div>
      )}
    </ModalFrame>
  );
}

function ModalCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <article className="rounded-soft border border-borderLight bg-white/85 p-6 shadow-card">
      <h3 className="text-center text-2xl font-bold text-purple-primary">{title}</h3>
      <div className="mt-6">{children}</div>
    </article>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-5">
      {items.map((item) => (
        <li key={item} className="flex gap-4">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-lavender text-purple-primary">
            <CheckCircle2 size={22} />
          </span>
          <span className="font-semibold">{item}</span>
        </li>
      ))}
    </ul>
  );
}

function Info({ icon: Icon, title, text }: { icon: React.ComponentType<{ size?: number; className?: string }>; title: string; text: string }) {
  return (
    <article className="flex gap-4">
      <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-lavender text-purple-primary">
        <Icon size={28} />
      </span>
      <span>
        <h3 className="font-bold text-purple-primary">{title}</h3>
        <p className="mt-1 whitespace-pre-line text-sm leading-5">{text}</p>
      </span>
    </article>
  );
}
