import MeharLogo from "./MeharLogo";

export default function Footer() {
  return (
    <footer id="contact" className="bg-navy-deep border-t border-gold/10">
      <div className="max-w-6xl mx-auto px-5 md:px-8 py-16 lg:py-20">
        <div className="grid lg:grid-cols-3 gap-12 lg:gap-16">
          {/* Brand & info */}
          <div>
            <a href="#home" className="flex items-center gap-4 mb-5 group">
              <MeharLogo variant="full" className="h-24 w-24 drop-shadow-xl group-hover:scale-105 transition-transform duration-300" />
              <div className="leading-tight">
                <div className="text-white font-display text-xl font-bold tracking-tight">Mehar <span className="text-gold">Home</span></div>
                <div className="text-[10px] text-gold/80 tracking-[0.15em] uppercase font-medium">Maintenance · Islamabad</div>
              </div>
            </a>
            <p className="text-white/50 text-sm leading-relaxed mb-5">
              One Call · All Solutions — Your trusted home maintenance partner in D-12 Markaz, Islamabad and surrounding sectors.
            </p>
            <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-3 py-1.5 text-xs text-white/60 font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Available Now — Emergencies Welcome
            </div>
          </div>

          {/* Quick links & contact */}
          <div>
            <h4 className="text-white font-display text-xl font-bold mb-5">Quick Links</h4>
            <div className="flex flex-wrap gap-2 mb-6">
              {["Electrician", "AC Repair", "Plumbing", "CCTV", "AC Sale"].map((link) => (
                <a
                  key={link}
                  href="#services"
                  className="text-xs font-medium bg-white/5 hover:bg-white/10 text-white/70 hover:text-white px-3 py-1.5 rounded-lg border border-white/10 transition-colors"
                >
                  {link}
                </a>
              ))}
            </div>
            <h4 className="text-white font-display text-xl font-bold mb-3">Contact</h4>
            <div className="space-y-1 text-sm text-white/60">
              <div><a href="tel:+923167085236" className="hover:text-gold transition-colors">Phone: +92 316 7085236</a></div>
              <div><a href="https://wa.me/923167085236" target="_blank" rel="noopener noreferrer" className="hover:text-gold transition-colors">WhatsApp: Same Number</a></div>
              <div>
                <a
                  href="https://maps.google.com/?cid=669518067222834166"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gold transition-colors"
                >
                  Location: D-12 Markaz, Islamabad
                </a>
              </div>
            </div>
          </div>

          {/* Map embed */}
          <div>
            <h4 className="text-white font-display text-xl font-bold mb-4">
              <a
                href="https://maps.google.com/?cid=669518067222834166"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gold transition-colors"
              >
                Find Us — D-12 Markaz
              </a>
            </h4>
            <div className="rounded-2xl overflow-hidden border border-white/10 shadow-2xl shadow-black/30">
              <iframe
                title="Mehar Home Maintenance — D-12 Markaz, Islamabad"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3301.261688576087!2d73.059694!3d33.643454!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3fe4a8e2e777f7fd%3A0x8e8e7e7e1a9c2e2!2sD-12%20Markaz%2C%20Islamabad%2C%20Pakistan!5e0!3m2!1sen!2s!4v1750000000000!5m2!1sen!2s"
                width="100%"
                height="220"
                style={{ border: 0, filter: "grayscale(0.35) contrast(1.05)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/30">
          <div>© {new Date().getFullYear()} Mehar Home Maintenance — D-12 Markaz, Islamabad. All rights reserved.</div>
          <div className="flex gap-6">
            <a href="#home" className="hover:text-gold transition-colors">Home</a>
            <a href="#services" className="hover:text-gold transition-colors">Services</a>
            <a href="#reviews" className="hover:text-gold transition-colors">Reviews</a>
            <a href="#contact" className="hover:text-gold transition-colors">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
