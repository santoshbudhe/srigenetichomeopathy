import { Facebook, Instagram, MessageCircle } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { assets, navigation, siteSettings } from "../data/siteData";
import { openWhatsApp, scrollToSection } from "../utils/actions";

type FooterProps = {
  compact?: boolean;
};

export function Footer({ compact = false }: FooterProps) {
  const navigate = useNavigate();
  const location = useLocation();

  const handleNav = (target: string) => {
    if (location.pathname !== "/") {
      navigate("/");
      window.setTimeout(() => scrollToSection(target), 80);
      return;
    }
    scrollToSection(target);
  };

  return (
    <footer className="site-footer relative z-20 bg-purple-dark text-white">
      <div className={`site-footer-inner content-container py-5 ${compact ? "" : "md:grid md:grid-cols-[1fr_auto_1fr] md:items-center md:gap-8"}`}>
        <div className="footer-brand flex items-center gap-4">
          <img src={assets.logo} alt="Sri Genetic Homeopathy logo" className="h-14 w-20 object-contain md:h-16 md:w-24" />
          <div>
            <p className="text-2xl font-semibold leading-tight">Sri Genetic Homeopathy</p>
            <p className="mt-1 text-base text-white/85">{siteSettings.footerPhilosophy}</p>
          </div>
        </div>

        {!compact && (
          <nav aria-label="Footer navigation" className="footer-nav mt-6 flex flex-wrap justify-center gap-x-5 gap-y-3 text-sm md:mt-0">
            {navigation.map((item) => (
              <button key={item.id} type="button" onClick={() => handleNav(item.target)} className="hover:text-green-soft focus:outline-none focus:ring-2 focus:ring-white">
                {item.label}
              </button>
            ))}
          </nav>
        )}

        <div className="footer-social mt-5 flex justify-start gap-5 md:mt-0 md:justify-end">
          <button type="button" aria-label="Facebook placeholder" className="social-button"><Facebook size={26} /></button>
          <button type="button" aria-label="Instagram placeholder" className="social-button"><Instagram size={26} /></button>
          <button type="button" aria-label="WhatsApp consultation" onClick={() => openWhatsApp()} className="social-button"><MessageCircle size={26} /></button>
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className="content-container py-3 text-center text-sm text-white/85">
          <span>&copy; 2024 Sri Genetic Homeopathy. All Rights Reserved.</span>
          <span className="mx-3 hidden md:inline">|</span>
          <Link className="mx-2 hover:text-green-soft" to="/privacy-policy">Privacy Policy</Link>
          <span>|</span>
          <Link className="mx-2 hover:text-green-soft" to="/terms-and-conditions">Terms & Conditions</Link>
        </div>
      </div>
    </footer>
  );
}
