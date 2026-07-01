import { X } from "lucide-react";
import { type ReactNode, useEffect, useRef } from "react";
import { assets } from "../../data/siteData";

type ModalFrameProps = {
  open: boolean;
  label: string;
  onClose: () => void;
  children: ReactNode;
};

export function ModalFrame({ open, label, onClose, children }: ModalFrameProps) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusable = panelRef.current?.querySelectorAll<HTMLElement>(
      "a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex='-1'])",
    );
    focusable?.[0]?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
      if (event.key !== "Tab" || !focusable || focusable.length === 0) {
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 bg-purple-dark/45 p-0 md:p-6" role="presentation" onMouseDown={onClose}>
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        className="modal-canvas mx-auto h-full max-w-[1328px] overflow-y-auto bg-cream shadow-modal md:rounded-large"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="modal-masthead sticky top-0 z-20 flex items-center justify-between border-b border-purple-primary/10 bg-cream/90 px-5 py-3 backdrop-blur-md md:px-10">
          <div className="flex items-center gap-3">
            <img src={assets.logo} alt="Sri Genetic Homeopathy logo" className="h-14 w-20 object-contain md:h-16 md:w-24" />
            <span className="brand-wordmark leading-tight">
              <span className="block text-xl font-bold text-purple-primary md:text-2xl">Sri Genetic</span>
              <span className="block text-lg font-semibold text-green-natural md:text-xl">Homeopathy</span>
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="grid h-11 w-11 place-items-center rounded-full bg-white text-purple-primary shadow-card focus:outline-none focus:ring-2 focus:ring-purple-primary"
          >
            <X size={24} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
