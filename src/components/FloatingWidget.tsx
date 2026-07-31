import { Phone, MessageCircle } from "lucide-react";

export default function FloatingWidget() {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 items-end">
      <a
        href="https://wa.me/923167085236"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Book on WhatsApp"
        className="pulse-ring w-14 h-14 rounded-full bg-emerald-500 hover:bg-emerald-400 text-white flex items-center justify-center shadow-2xl shadow-emerald-500/40 hover:scale-110 transition-all duration-300"
        title="Book on WhatsApp"
      >
        <MessageCircle size={26} strokeWidth={2.5} />
      </a>
      <a
        href="tel:+923167085236"
        aria-label="Call Now"
        className="w-12 h-12 rounded-full bg-gold hover:bg-gold-light text-navy-deep flex items-center justify-center shadow-2xl shadow-gold/40 hover:scale-110 transition-all duration-300"
        title="Call Now"
      >
        <Phone size={22} strokeWidth={2.5} />
      </a>
    </div>
  );
}
