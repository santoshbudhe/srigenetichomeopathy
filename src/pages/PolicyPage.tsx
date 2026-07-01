import { Link } from "react-router-dom";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { siteSettings } from "../data/siteData";

type PolicyPageProps = {
  type: "privacy" | "terms";
};

export default function PolicyPage({ type }: PolicyPageProps) {
  const isPrivacy = type === "privacy";

  return (
    <div className="min-h-screen bg-cream">
      <Header simple />
      <main className="page-ornament px-4 py-12">
        <article className="mx-auto max-w-4xl rounded-large border border-borderLight bg-white/90 p-6 shadow-card md:p-10">
          <p className="text-sm font-semibold uppercase tracking-wide text-green-natural">{siteSettings.businessName}</p>
          <h1 className="mt-3 text-3xl font-bold text-purple-primary md:text-5xl">
            {isPrivacy ? "Privacy Policy" : "Terms & Conditions"}
          </h1>
          <p className="mt-5 text-[#5A5A5A]">
            This page is prepared for the MVP website. Final legal copy can be added when clinic-specific policy details are provided.
          </p>
          <div className="mt-8 space-y-5 text-[#333]">
            <section>
              <h2 className="text-xl font-semibold text-purple-primary">Information Status</h2>
              <p className="mt-2">
                Contact information, email, phone, WhatsApp number, city and map link are currently marked as TBD in the site data.
              </p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-purple-primary">Website Purpose</h2>
              <p className="mt-2">
                The website presents clinic information, treatment categories and consultation options for patient enquiries.
              </p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-purple-primary">Medical Note</h2>
              <p className="mt-2">
                Content on this website is informational and should be reviewed by the clinic before publication.
              </p>
            </section>
          </div>
          <Link className="mt-8 inline-flex rounded-full bg-purple-primary px-6 py-3 font-semibold text-white" to="/">
            Back to Home
          </Link>
        </article>
      </main>
      <Footer compact />
    </div>
  );
}
