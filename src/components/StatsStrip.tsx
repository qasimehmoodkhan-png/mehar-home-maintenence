import { useEffect, useRef } from "react";
import { animate, useInView } from "framer-motion";

function Counter({ to, suffix, decimals = 0 }: { to: number; suffix?: string; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        if (ref.current) {
          const val = decimals ? v.toFixed(decimals) : Math.round(v).toLocaleString();
          ref.current.textContent = val + (suffix ?? "");
        }
      },
    });
    return () => controls.stop();
  }, [inView, to, suffix, decimals]);

  return <span ref={ref}>0{suffix ?? ""}</span>;
}

const stats = [
  { to: 10, suffix: "+", label: "Years Experience" },
  { to: 2000, suffix: "+", label: "Services Done" },
  { to: 13, suffix: "+", label: "Google Reviews" },
  { to: 30, suffix: "", label: "Min Response" },
];

export default function StatsStrip() {
  return (
    <section className="bg-gradient-to-r from-navy via-navy-deep to-navy py-10 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(197,160,89,0.15),transparent_50%)]" />
      <div className="max-w-6xl mx-auto px-5 md:px-8 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10">
          {stats.map((s) => (
            <div key={s.label} className="text-center group">
              <div className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-gold mb-1 group-hover:scale-105 transition-transform duration-300 inline-block">
                <Counter to={s.to} suffix={s.suffix} />
              </div>
              <div className="text-white/50 text-xs md:text-sm font-medium tracking-wide uppercase">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
