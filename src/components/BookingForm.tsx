import { useState } from "react";
import { ChevronRight, Send, CheckCircle2, Clock, User, MapPin, Wrench } from "lucide-react";

const services = [
  "Electrician",
  "AC Repair & Servicing",
  "Plumbing",
  "CCTV & Security",
  "AC Sale & Purchase",
  "Appliance Maintenance",
];

const sectors = [
  "D-12 Markaz",
  "E-11",
  "F-11",
  "G-13",
  "B-17",
  "Other Islamabad",
];

const steps = ["Select Service", "Location & Time", "Confirm Details"];

export default function BookingForm() {
  const [step, setStep] = useState(0);
  const [service, setService] = useState("");
  const [sector, setSector] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [time, setTime] = useState("ASAP");
  const [submitted, setSubmitted] = useState(false);

  const canProceed = () => {
    if (step === 0) return !!service;
    if (step === 1) return !!sector;
    return !!name.trim() && !!phone.trim();
  };

  const handleSubmit = () => {
    setSubmitted(true);
    const msg = `Hi Mehar Home Maintenance, I need ${service} in ${sector}. Please share estimated quote. — ${name} (${phone}), preferred time: ${time}`;
    window.open(
      `https://wa.me/923167085236?text=${encodeURIComponent(msg)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <section id="contact" className="py-24 bg-white relative overflow-hidden">
      {/* Background shapes */}
      <div className="absolute -top-40 -right-40 w-[500px] h-[500px] bg-gold/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -left-20 w-[400px] h-[400px] bg-navy/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16 items-start">
          {/* Left info */}
          <div className="lg:col-span-2">
            <span className="inline-block text-gold font-semibold text-sm tracking-[0.2em] uppercase mb-3">Quick Booking</span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-navy mb-5 leading-tight">
              Request a <br /> <span className="italic text-navy/60">Free Quote</span>
            </h2>
            <p className="text-stone-text/70 leading-relaxed mb-8">
              Fill in your details and we will send you a quick quote directly on WhatsApp. Typical response within 10 minutes during business hours.
            </p>

            <div className="space-y-4">
              {[
                { icon: Clock, label: "Typical Response", value: "Within 10 mins" },
                { icon: User, label: "Direct Contact", value: "+92 316 7085236" },
                { icon: MapPin, label: "Service Area", value: "D-12 + Surrounding" },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-4 p-4 rounded-2xl bg-cream border border-stone-text/5">
                  <div className="w-11 h-11 rounded-xl bg-navy flex items-center justify-center shadow-lg shadow-navy/10 shrink-0">
                    <item.icon size={20} className="text-gold" />
                  </div>
                  <div>
                    <div className="text-xs text-stone-text/40 font-medium uppercase tracking-wider">{item.label}</div>
                    <div className="text-navy font-semibold">{item.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form card */}
          <div className="lg:col-span-3">
            <div className="bg-gradient-to-b from-navy-deep to-navy rounded-[2rem] p-8 md:p-10 shadow-2xl shadow-navy/25 relative overflow-hidden">
              {/* Gold decorative circle */}
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-gold/10 rounded-full blur-2xl pointer-events-none" />

              <div className="relative z-10">
                {/* Step indicator */}
                <div className="flex items-center gap-3 mb-8">
                  {steps.map((s, i) => (
                    <div key={s} className="flex items-center gap-3 flex-1">
                      <div
                        className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold shadow-lg transition-all duration-300 ${
                          i < step
                            ? "bg-gold text-navy-deep"
                            : i === step
                            ? "bg-white text-navy shadow-white/20"
                            : "bg-white/10 text-white/30 border border-white/10"
                        }`}
                      >
                        {i < step ? <CheckCircle2 size={16} /> : i + 1}
                      </div>
                      <span
                        className={`text-xs font-semibold hidden sm:block leading-tight ${
                          i <= step ? "text-white" : "text-white/30"
                        }`}
                      >
                        {s}
                      </span>
                      {i < steps.length - 1 && (
                        <div className={`h-[2px] flex-1 rounded-full mx-1 ${i < step ? "bg-gold" : "bg-white/10"}`} />
                      )}
                    </div>
                  ))}
                </div>

                {/* Form content */}
                <div className="min-h-[240px]">
                  {step === 0 && (
                    <div className="animate-fade-up">
                      <h3 className="text-white font-display text-2xl mb-2">Select Service</h3>
                      <p className="text-white/50 text-sm mb-6">What do you need help with?</p>
                      <div className="grid sm:grid-cols-2 gap-3">
                        {services.map((s) => (
                          <button
                            key={s}
                            onClick={() => setService(s)}
                            className={`text-left px-5 py-4 rounded-2xl border-2 transition-all duration-300 font-medium text-sm ${
                              service === s
                                ? "bg-gold border-gold text-navy-deep shadow-lg shadow-gold/20"
                                : "bg-white/5 border-white/10 text-white hover:bg-white/10 hover:border-white/20"
                            }`}
                          >
                            <Wrench size={16} className={`inline mr-2 -mt-0.5 ${service === s ? "text-navy-deep" : "text-gold/70"}`} />
                            {s}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {step === 1 && (
                    <div className="animate-fade-up">
                      <h3 className="text-white font-display text-2xl mb-2">Location & Timing</h3>
                      <p className="text-white/50 text-sm mb-6">Where should we come and when?</p>
                      <div className="space-y-4">
                        <div>
                          <label className="text-xs text-white/40 font-medium uppercase tracking-wider mb-2 block">Sector / Area</label>
                          <div className="flex flex-wrap gap-2">
                            {sectors.map((sec) => (
                              <button
                                key={sec}
                                onClick={() => setSector(sec)}
                                className={`px-4 py-2.5 rounded-xl border text-sm font-medium transition-all ${
                                  sector === sec
                                    ? "bg-gold border-gold text-navy-deep shadow-lg shadow-gold/20"
                                    : "bg-white/5 border-white/10 text-white hover:bg-white/10"
                                }`}
                              >
                                {sec}
                              </button>
                            ))}
                          </div>
                        </div>
                        <div>
                          <label className="text-xs text-white/40 font-medium uppercase tracking-wider mb-2 block">Preferred Time</label>
                          <div className="flex flex-wrap gap-2">
                            {["ASAP", "Morning (8-12)", "Afternoon (12-5)", "Evening (5-10)", "Tomorrow"].map((t) => (
                              <button
                                key={t}
                                onClick={() => setTime(t)}
                                className={`px-4 py-2 rounded-xl border text-sm font-medium transition-all ${
                                  time === t
                                    ? "bg-gold border-gold text-navy-deep shadow-lg shadow-gold/20"
                                    : "bg-white/5 border-white/10 text-white hover:bg-white/10"
                                }`}
                              >
                                {t}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {step === 2 && (
                    <div className="animate-fade-up">
                      <h3 className="text-white font-display text-2xl mb-2">Your Details</h3>
                      <p className="text-white/50 text-sm mb-6">Confirm and send to WhatsApp.</p>
                      <div className="space-y-3">
                        <input
                          type="text"
                          placeholder="Full Name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="w-full bg-white/10 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 transition-all text-sm"
                        />
                        <input
                          type="tel"
                          placeholder="Phone Number (e.g. +92316...)"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="w-full bg-white/10 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 transition-all text-sm"
                        />
                        <div className="bg-white/5 rounded-xl p-4 border border-white/10 text-sm space-y-1">
                          <div><span className="text-white/40">Service:</span> <span className="text-gold font-medium">{service || "—"}</span></div>
                          <div><span className="text-white/40">Location:</span> <span className="text-white font-medium">{sector || "—"}</span></div>
                          <div><span className="text-white/40">Time:</span> <span className="text-white font-medium">{time}</span></div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div className="flex gap-3 mt-8">
                  {step > 0 && (
                    <button
                      onClick={() => setStep(step - 1)}
                      className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 text-white font-medium text-sm border border-white/10 transition-all"
                    >
                      Back
                    </button>
                  )}
                  {step < 2 ? (
                    <button
                      onClick={() => canProceed() && setStep(step + 1)}
                      disabled={!canProceed()}
                      className={`flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold text-sm transition-all ${
                        canProceed()
                          ? "bg-gold text-navy-deep hover:bg-gold-light shadow-xl shadow-gold/25 active:scale-[0.98]"
                          : "bg-white/10 text-white/30 cursor-not-allowed"
                      }`}
                    >
                      Next <ChevronRight size={16} />
                    </button>
                  ) : (
                    <button
                      onClick={handleSubmit}
                      disabled={submitted}
                      className={`flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold text-sm transition-all ${
                        submitted
                          ? "bg-emerald-500 text-white"
                          : "bg-gold text-navy-deep hover:bg-gold-light shadow-xl shadow-gold/25 active:scale-[0.98]"
                      }`}
                    >
                      {submitted ? (
                        <>
                          <CheckCircle2 size={18} /> Sent to WhatsApp
                        </>
                      ) : (
                        <>
                          <Send size={18} /> Send Quote Request
                        </>
                      )}
                    </button>
                  )}
                </div>

                <p className="text-white/30 text-xs mt-4">Your details are only used to send your quote request via WhatsApp.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
