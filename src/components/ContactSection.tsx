import { contactCards, siteSettings } from "../data/siteData";
import { openMap } from "../utils/actions";

export function ContactSection() {
  return (
    <section id="contact" className="section-shell py-2 md:py-3" aria-labelledby="contact-heading">
      <h2 id="contact-heading" className="sr-only">Location & Contact</h2>
      <div className="scroll-row contact-strip rounded-soft border border-borderLight bg-lavender/78 p-3 shadow-card">
        {contactCards.slice(0, 3).map(({ title, text, icon: Icon }) => (
          <article key={title} className="scroll-card min-w-[260px] flex-1 gap-4 border-r border-purple-primary/20 p-2 last:border-r-0">
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-white text-purple-primary">
              <Icon size={30} />
            </span>
            <span>
              <h3 className="font-bold text-purple-primary">{title}</h3>
              <p className="whitespace-pre-line text-sm leading-5">{text}</p>
              {title === "Visit Our Clinic" && siteSettings.googleMapLink !== "TBD" && (
                <button type="button" onClick={openMap} className="mt-2 text-sm font-bold text-purple-primary">
                  View on Map
                </button>
              )}
            </span>
          </article>
        ))}
        <button
          type="button"
          onClick={openMap}
          className="scroll-card min-w-[240px] flex-[0_0_240px] overflow-hidden rounded-lg border border-purple-primary/15 bg-white p-0 text-left"
          aria-label="Open Sri Genetic Homeopathy in Google Maps"
        >
          <img
            src="/assets/google-map-clinic.png"
            alt="Map showing the Sri Genetic Homeopathy clinic in Ramgopalpet"
            className="h-full min-h-28 w-full object-cover"
          />
        </button>
      </div>
    </section>
  );
}
