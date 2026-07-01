import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { assets, navigation } from "../data/siteData";
import { scrollToSection } from "../utils/actions";

type HeaderProps = {
  simple?: boolean;
};

export function Header({ simple = false }: HeaderProps) {
  const [open, setOpen] = useState(false);
  const [activeItem, setActiveItem] = useState("home");
  const navigate = useNavigate();
  const location = useLocation();

  const handleNav = (id: string, target: string) => {
    setOpen(false);
    setActiveItem(id);
    if (location.pathname !== "/") {
      navigate("/");
      window.setTimeout(() => scrollToSection(target), 80);
      return;
    }
    scrollToSection(target);
  };

  return (
    <header className="top-0 z-40 border-b border-purple-primary/10 bg-cream/90 backdrop-blur-xl md:sticky">
      <div className="content-container flex h-[72px] items-center justify-between md:h-[80px]">
        <Link to="/" className="flex items-center gap-2" aria-label="Sri Genetic Homeopathy home">
          <img src={assets.logo} alt="Sri Genetic Homeopathy logo" className="h-14 w-[82px] object-contain md:h-[68px] md:w-[104px]" />
          <span className="brand-wordmark leading-tight">
            <span className="block text-2xl font-bold text-purple-primary md:text-[31px]">Sri Genetic</span>
            <span className="block text-xl font-semibold text-green-natural md:text-[25px]">Homeopathy</span>
          </span>
        </Link>

        {!simple && (
          <nav aria-label="Primary navigation" className="hidden items-center gap-1 xl:flex">
            {navigation.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id, item.target)}
                aria-current={activeItem === item.id ? "page" : undefined}
                className={`nav-link ${activeItem === item.id ? "nav-link-active" : ""}`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        )}

        {!simple && (
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center text-purple-primary xl:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={30} /> : <Menu size={34} />}
          </button>
        )}
      </div>

      {open && !simple && (
        <div className="fixed inset-0 top-[72px] z-50 bg-purple-dark/25 xl:hidden" onClick={() => setOpen(false)}>
          <nav
            aria-label="Mobile navigation"
            className="ml-auto h-[calc(100vh-72px)] w-[85vw] max-w-[340px] border-l border-borderLight bg-cream p-5 shadow-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <img src={assets.logo} alt="" className="h-16 w-24 object-contain" />
            <div className="mt-5 grid gap-2">
              {navigation.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id, item.target)}
                  className="rounded-xl px-4 py-3 text-left font-semibold text-purple-primary hover:bg-lavender focus:outline-none focus:ring-2 focus:ring-purple-primary"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
