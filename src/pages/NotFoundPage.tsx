import { Link } from "react-router-dom";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-cream">
      <Header simple />
      <main className="page-ornament flex min-h-[60vh] items-center justify-center px-4 py-16">
        <section className="max-w-xl rounded-large border border-borderLight bg-white/90 p-8 text-center shadow-card">
          <p className="text-sm font-semibold uppercase tracking-wide text-green-natural">404</p>
          <h1 className="mt-3 text-4xl font-bold text-purple-primary">Page Not Found</h1>
          <p className="mt-4 text-[#5A5A5A]">The page you are looking for is not available.</p>
          <Link className="mt-8 inline-flex rounded-full bg-purple-primary px-6 py-3 font-semibold text-white" to="/">
            Return Home
          </Link>
        </section>
      </main>
      <Footer compact />
    </div>
  );
}
