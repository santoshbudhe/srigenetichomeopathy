import { trustItems } from "../data/siteData";

export function Strip() {
  return (
    <section className="trust-section content-container" aria-label="Clinic trust highlights">
      <div className="scroll-row trust-strip rounded-soft border border-borderLight bg-white/85 p-3 shadow-card">
        {trustItems.map(({ label, value, icon: Icon }) => (
          <article key={label} className="scroll-card min-w-[190px] flex-1 items-center justify-center gap-3 border-r border-purple-primary/20 last:border-r-0">
            <Icon aria-hidden="true" className="shrink-0 text-purple-primary" size={34} />
            <p className="max-w-[130px] text-sm font-semibold leading-tight">
              {value && <strong className="block text-base leading-none text-purple-primary md:text-lg">{value}</strong>}
              <span className={value ? "mt-1 block" : ""}>{label}</span>
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
