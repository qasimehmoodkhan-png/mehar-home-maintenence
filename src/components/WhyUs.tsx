import { Building2, Wrench, Banknote } from "lucide-react";
import Reveal from "./Reveal";

const features = [
  {
    icon: Building2,
    title: "Local & Fast",
    desc: "Strategically based in D-12 Markaz for rapid dispatch. We know Islamabad's sectors inside out.",
  },
  {
    icon: Wrench,
    title: "All-in-One Solution",
    desc: "One call covers electrical, plumbing, cooling, security, and appliance issues — no need to call multiple vendors.",
  },
  {
    icon: Banknote,
    title: "Transparent Pricing",
    desc: "Clear rates before work begins with no hidden fees. You approve the quote before we start.",
  },
];

export default function WhyUs() {
  return (
    <section id="about" className="py-24 bg-navy relative overflow-hidden">
      {/* Gold glow */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-gold/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-5 md:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <Reveal>
            <span className="inline-block text-gold font-semibold text-sm tracking-[0.2em] uppercase mb-3">Why Mehar</span>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              One Call. <br /> <span className="italic text-gold/90">All Solutions.</span>
            </h2>
            <p className="text-white/60 text-lg leading-relaxed mb-8">
              We combine local expertise with professional service to make home maintenance simple, fast, and reliable for homeowners across Islamabad.
            </p>

            <div className="space-y-4">
              {features.map((f) => (
                <div key={f.title} className="flex gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gold to-gold-light flex items-center justify-center shadow-lg shadow-gold/20 shrink-0">
                    <f.icon size={22} className="text-navy-deep" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-lg mb-0.5">{f.title}</h4>
                    <p className="text-white/50 text-sm leading-relaxed">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal className="relative" delay={0.2}>
            <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/10 rounded-[2.5rem] p-8 md:p-10 shadow-2xl shadow-black/20">
              <h3 className="font-display text-3xl font-bold text-white mb-6">Operating Hours</h3>
              <div className="space-y-3 mb-8">
                {[
                  { day: "Monday — Friday", hours: "8:00 AM — 10:00 PM" },
                  { day: "Saturday", hours: "9:00 AM — 9:00 PM" },
                  { day: "Sunday", hours: "10:00 AM — 8:00 PM" },
                  { day: "Emergency", hours: "24/7 Available" },
                ].map((row) => (
                  <div key={row.day} className="flex justify-between items-center py-3 border-b border-white/10 last:border-0">
                    <span className="text-white/70">{row.day}</span>
                    <span className="text-gold font-medium">{row.hours}</span>
                  </div>
                ))}
              </div>

              <a href="tel:+923167085236" className="block w-full text-center bg-gold hover:bg-gold-light text-navy-deep font-extrabold text-xl py-5 rounded-2xl shadow-lg shadow-gold/30 hover:shadow-gold/50 transition-all hover:-translate-y-1">
                Call Now: +92 316 7085236
              </a>
              <a
                href="https://wa.me/923167085236"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center bg-white/10 hover:bg-white/15 text-white font-bold py-3 rounded-2xl border border-white/10 mt-3 transition-all"
              >
                Message on WhatsApp
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
