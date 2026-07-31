import { Zap, Snowflake, Droplets, Video, Tag, Wrench } from "lucide-react";
import Reveal from "./Reveal";

const services = [
  {
    icon: Zap,
    title: "Electrician Work",
    desc: "Short circuits, switches, distribution boards, wiring, breaker fixes, light installations, and troubleshooting.",
    highlights: ["Wiring Repair", "Breaker Fix", "Light Installation"],
  },
  {
    icon: Snowflake,
    title: "AC Repair & Servicing",
    desc: "Chemical wash, gas charging, master service, repair, deep cleaning, installation & uninstallation.",
    highlights: ["Chemical Wash", "Gas Charging", "Installation"],
  },
  {
    icon: Droplets,
    title: "Plumbing Solutions",
    desc: "Motor pumps, leakage repairs, pipe fitting, sanitary fixture installations, water pump issues, and more.",
    highlights: ["Leak Repair", "Pipe Fitting", "Water Pump"],
  },
  {
    icon: Video,
    title: "CCTV Security Setup",
    desc: "Camera installation, wiring, DVR configuration, setup, troubleshooting, and maintenance for your property.",
    highlights: ["Camera Install", "DVR Setup", "Wiring"],
  },
  {
    icon: Tag,
    title: "AC Sale & Purchase",
    desc: "Buying and selling used and new AC units. Consultation, pricing, and safe delivery across Islamabad sectors.",
    highlights: ["Used AC", "New Units", "Delivery"],
  },
  {
    icon: Wrench,
    title: "Appliance & Maintenance",
    desc: "General appliance repair, installation assistance, consultation for all household and commercial equipment.",
    highlights: ["Repair", "Installation", "Consultation"],
  },
];

export default function Services() {
  return (
    <section id="services" className="relative py-24 bg-cream">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <Reveal className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block text-gold font-semibold text-sm tracking-[0.2em] uppercase mb-3">Our Services</span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-navy mb-5 leading-tight">
            Core Services <br /> <span className="italic text-navy/60">Grid</span>
          </h2>
          <p className="text-stone-text/70 text-lg leading-relaxed">
            Everything your home needs — from emergency repairs to full installations — handled by skilled technicians in your area.
          </p>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <Reveal key={s.title} delay={(i % 3) * 0.12}>
                <a
                  href="#contact"
                  className="group card-lift bg-white rounded-3xl p-8 border border-stone-text/5 relative overflow-hidden shadow-sm hover:shadow-xl block h-full"
                >
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-gold via-gold-light to-gold/30" />

                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-navy to-navy-light flex items-center justify-center mb-6 shadow-xl shadow-navy/15 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                    <Icon size={26} className="text-gold" strokeWidth={2} />
                  </div>

                  <h3 className="font-display text-2xl font-bold text-navy mb-3 group-hover:text-navy-deep transition-colors">
                    {s.title}
                  </h3>
                  <p className="text-stone-text/60 text-sm leading-relaxed mb-5">{s.desc}</p>

                  <div className="flex flex-wrap gap-2">
                    {s.highlights.map((h) => (
                      <span
                        key={h}
                        className="text-xs font-medium bg-cream text-navy/80 px-2.5 py-1 rounded-md border border-stone-text/8"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                </a>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
