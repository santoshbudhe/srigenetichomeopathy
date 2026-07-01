import { siteSettings } from "../data/siteData";

const isKnown = (value: string) => value.trim().toUpperCase() !== "TBD";

export function callClinic() {
  if (isKnown(siteSettings.phoneNumber)) {
    const cleanNumber = siteSettings.phoneNumber.replace(/[^\d+]/g, "");
    window.location.href = `tel:${cleanNumber}`;
  }
}

export function openWhatsApp(message?: string) {
  if (!isKnown(siteSettings.whatsappNumber)) {
    return;
  }

  const cleanNumber = siteSettings.whatsappNumber.replace(/\D/g, "");
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  window.open(`https://wa.me/${cleanNumber}${text}`, "_blank", "noopener,noreferrer");
}

export function openMap() {
  if (isKnown(siteSettings.googleMapLink)) {
    window.open(siteSettings.googleMapLink, "_blank", "noopener,noreferrer");
  }
}

export function scrollToSection(target: string) {
  document.getElementById(target)?.scrollIntoView({ behavior: "smooth", block: "start" });
}
