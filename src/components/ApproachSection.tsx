import { approachSteps } from "../data/siteData";

export function ApproachSection() {
  return (
    <section id="approach" className="section-shell py-2 md:py-3" aria-labelledby="approach-heading">
      <h2 id="approach-heading" className="section-title text-center">Our Approach</h2>
      <div className="approach-row mt-3 flex justify-between p-4">
        {approachSteps.map(({ title, text, icon: Icon }, index) => (
          <article key={title} className="min-w-0 flex-1 text-center">
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-full border border-borderLight bg-lavender text-purple-primary">
              <Icon size={26} />
            </span>
            <span className="mx-auto -mt-14 mb-8 grid h-7 w-7 place-items-center rounded-full bg-purple-primary text-sm font-bold text-white">{index + 1}</span>
            <h3 className="font-bold">{title}</h3>
            <p className="mx-auto mt-1 max-w-72 text-sm leading-5">{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
