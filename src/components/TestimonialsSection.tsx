import { ArrowLeft, ArrowRight, Quote, Star } from "lucide-react";
import { testimonials } from "../data/siteData";
import { Dots } from "./TreatmentsSection";

export function TestimonialsSection() {
  return (
    <section id="reviews" className="section-shell py-2 md:py-3" aria-labelledby="reviews-heading">
      <h2 id="reviews-heading" className="section-title text-center">What Our Patients Say</h2>
      <div className="relative mt-4">
        <button type="button" aria-label="Previous testimonials" className="carousel-arrow left-0 hidden md:inline-flex">
          <ArrowLeft size={20} />
        </button>
        <div className="scroll-row gap-5 px-2 md:px-10">
          {testimonials.map((testimonial) => (
            <article key={testimonial.author} className="testimonial-card scroll-card min-w-[285px] flex-[0_0_82%] flex-col rounded-xl border border-borderLight bg-white/92 p-5 shadow-card md:flex-1">
              <div className="flex items-center gap-4">
                <Quote className="text-purple-primary" size={34} />
                <span className="flex text-[#F5A800]" aria-label={`${testimonial.rating} out of 5 stars`}>
                  {Array.from({ length: testimonial.rating }).map((_, index) => <Star key={index} size={18} fill="currentColor" />)}
                </span>
              </div>
              <blockquote className="mt-4 flex-1 text-sm italic leading-6 text-[#333]">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>
              <p className="mt-4 font-bold text-purple-primary">&mdash; {testimonial.author}</p>
              <p className="mt-1 text-sm text-[#555]">{testimonial.treatment}</p>
            </article>
          ))}
        </div>
        <button type="button" aria-label="Next testimonials" className="carousel-arrow right-0 hidden md:inline-flex">
          <ArrowRight size={20} />
        </button>
      </div>
      <Dots count={3} active={0} />
    </section>
  );
}
