import { Phone, MessageCircle, Star, MapPin, Zap, ShieldCheck } from "lucide-react";
import MeharLogo from "./MeharLogo";

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-navy-deep">
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <img
          src="/hero-bg.jpg"
          alt="Modern Islamabad home"
          className="w-full h-full object-cover opacity-20 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-deep via-navy-deep/90 to-navy-deep/60" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,rgba(197,160,89,0.12),transparent_60%)]" />
      </div>

      <div className="relative max-w-6xl mx-auto px-5 md:px-8 pt-20 pb-28 lg:pt-28 lg:pb-36">
        <div className="flex items-center gap-10 lg:gap-16">
        <div className="max-w-3xl flex-1">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/8 border border-gold/30 backdrop-blur-md rounded-full px-4 py-2 mb-8 shadow-lg shadow-black/10">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-gold-light text-sm font-medium tracking-wide">Serving D-12, E-11, F-11, B-17 & nearby</span>
          </div>

          <h1 className="font-display text-5xl sm:text-6xl lg:text-8xl font-bold text-white leading-[1.05] mb-6 tracking-tight">
            Reliable Home <br />
            <span className="text-gradient-gold">Maintenance</span> <br />
            <span className="text-3xl sm:text-4xl lg:text-6xl font-normal italic text-white/80">in Islamabad</span>
          </h1>

          <p className="text-white/70 text-lg sm:text-xl leading-relaxed max-w-2xl mb-10 font-light">
            Electrician, AC Services, Plumbing, CCTV, & More. Fast response right to your doorstep in <span className="text-gold font-medium">D-12 Markaz</span> and surrounding sectors.
          </p>

          {/* Trust badges */}
          <div className="flex flex-wrap gap-3 mb-10">
            {[
              { icon: Star, label: "4.6/5 Rating", sub: "13+ Google Reviews" },
              { icon: MapPin, label: "D-12 Markaz", sub: "Based in Islamabad" },
              { icon: Zap, label: "30-Min Response", sub: "Emergency Callout" },
            ].map((b) => (
              <div key={b.label} className="flex items-center gap-3 bg-white/6 border border-white/10 rounded-2xl px-5 py-3.5 backdrop-blur-sm hover:bg-white/10 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-gold/15 flex items-center justify-center">
                  <b.icon size={20} className="text-gold" />
                </div>
                <div>
                  <div className="text-white font-semibold text-sm leading-none">{b.label}</div>
                  <div className="text-white/50 text-xs mt-1">{b.sub}</div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4">
            <a
              href="tel:+923167085236"
              className="inline-flex items-center gap-3 bg-gold hover:bg-gold-light text-navy-deep font-bold text-base px-8 py-4 rounded-full shadow-2xl shadow-gold/30 hover:shadow-gold/50 hover:-translate-y-1 transition-all duration-300"
            >
              <Phone size={20} strokeWidth={2.5} />
              Call Now: +92 316 7085236
            </a>
            <a
              href="https://wa.me/923167085236"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-white/10 hover:bg-white/15 text-white border border-white/20 font-bold text-base px-8 py-4 rounded-full backdrop-blur-md hover:-translate-y-1 transition-all duration-300"
            >
              <MessageCircle size={20} strokeWidth={2.5} />
              Book Service on WhatsApp
            </a>
          </div>
        </div>

        {/* Floating brand seal */}
        <div className="hidden lg:flex flex-col items-center shrink-0">
          <div className="animate-floaty relative">
            <div className="absolute inset-6 bg-gold/25 rounded-full blur-3xl" />
            <MeharLogo variant="full" className="relative h-[350px] w-[350px] drop-shadow-2xl" />
          </div>
          <div className="mt-8 flex items-center gap-2 text-white/60 text-sm font-medium bg-white/5 border border-white/10 rounded-full px-5 py-2.5 backdrop-blur-sm">
            <ShieldCheck size={16} className="text-gold" />
            One Call · All Solutions · Islamabad
          </div>
        </div>
        </div>
      </div>

      {/* Bottom decorative wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="w-full h-12 md:h-16 block">
          <path d="M0 30C240 60 480 0 720 30C960 60 1200 0 1440 30V60H0Z" fill="#F8F5F0" />
        </svg>
      </div>
    </section>
  );
}
