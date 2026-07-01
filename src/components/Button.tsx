import { MessageCircle, Phone } from "lucide-react";
import { callClinic, openWhatsApp } from "../utils/actions";

type CtaButtonProps = {
  variant: "call" | "whatsapp";
  message?: string;
  className?: string;
};

export function CtaButton({ variant, message, className = "" }: CtaButtonProps) {
  const isCall = variant === "call";
  const Icon = isCall ? Phone : MessageCircle;

  return (
    <button
      type="button"
      aria-label={isCall ? "Call clinic" : "Open WhatsApp consultation"}
      onClick={() => (isCall ? callClinic() : openWhatsApp(message))}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-purple-primary focus:ring-offset-2 ${
        isCall ? "bg-purple-primary hover:bg-purple-dark" : "bg-green-success hover:bg-green-natural"
      } ${className}`}
    >
      <Icon aria-hidden="true" size={20} />
      {isCall ? "Call Now" : "WhatsApp Consultation"}
    </button>
  );
}
