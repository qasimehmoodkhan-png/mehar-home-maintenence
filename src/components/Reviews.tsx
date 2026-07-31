import { Star, Quote } from "lucide-react";
import Reveal from "./Reveal";

const reviews = [
  {
    name: "Mahar Imran",
    text: "Plumber work was done very professionally. The repair was quick and clean — I recommend Mehar for any plumbing issue in D-12.",
    rating: 5,
    service: "Plumbing",
    date: "2 weeks ago",
  },
  {
    name: "Amjad Abbas",
    text: "Plumber work goodddd. Finishing was neat and the technician explained everything clearly. Will call again for sure.",
    rating: 5,
    service: "Plumbing",
    date: "3 weeks ago",
  },
  {
    name: "Fareed Khan",
    text: "Good work AC servicing. Chemical wash made the cooling much better. Very polite staff and fair rates.",
    rating: 4,
    service: "AC Servicing",
    date: "1 month ago",
  },
];

export default function Reviews() {
  return (
    <section id="reviews" className="py-24 bg-cream relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-[300px] h-[300px] bg-gold/10 rounded-full blur-3xl -translate-y-1/2 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <Reveal className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block text-gold font-semibold text-sm tracking-[0.2em] uppercase mb-3">Social Proof</span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-navy mb-5 leading-tight">
            What Clients <br /> <span className="italic text-navy/60">Say</span>
          </h2>
          <div className="inline-flex items-center gap-3 bg-navy text-white px-6 py-3 rounded-2xl shadow-xl shadow-navy/15">
            <div className="flex gap-0.5">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} size={18} className="text-gold fill-gold" />
              ))}
            </div>
            <div className="leading-none">
              <div className="font-bold text-lg">4.6</div>
              <div className="text-xs text-white/60">13+ Google Reviews</div>
            </div>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <Reveal key={r.name} delay={i * 0.12}>
            <div
              className="bg-white rounded-3xl p-8 border border-stone-text/5 shadow-sm hover:shadow-xl card-lift relative h-full"
            >
              <Quote size={32} className="text-gold/20 mb-4" />
              <div className="flex gap-0.5 mb-3">
                {[...Array(r.rating)].map((_, i) => (
                  <Star key={i} size={16} className="text-gold fill-gold" />
                ))}
              </div>
              <p className="text-stone-text/80 leading-relaxed mb-6 font-light italic">“{r.text}”</p>
              <div className="flex items-center justify-between pt-5 border-t border-stone-text/10">
                <div>
                  <div className="font-semibold text-navy">{r.name}</div>
                  <div className="text-xs text-stone-text/40">{r.service} · {r.date}</div>
                </div>
                <div className="text-xs font-bold bg-cream text-navy px-2.5 py-1 rounded-lg border border-stone-text/8">Verified</div>
              </div>
            </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
