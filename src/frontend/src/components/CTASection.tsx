import { ArrowRight, Zap } from "lucide-react";

export default function CTASection() {
  const scrollToContact = () => {
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative py-28 px-6 lg:px-8 overflow-hidden">
      {/* Divider */}
      <div className="section-divider mb-28" aria-hidden="true" />

      <div className="max-w-5xl mx-auto">
        <div className="relative rounded-3xl cta-gradient overflow-hidden px-8 py-20 md:py-24 text-center">
          {/* Noise */}
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.05'/%3E%3C/svg%3E\")",
              backgroundSize: "200px 200px",
            }}
            aria-hidden="true"
          />

          {/* Orbs inside the CTA card */}
          <div
            className="absolute top-0 left-1/4 w-64 h-64 rounded-full blur-[80px] opacity-40 pointer-events-none"
            style={{ background: "oklch(0.62 0.21 253 / 0.5)" }}
            aria-hidden="true"
          />
          <div
            className="absolute bottom-0 right-1/4 w-64 h-64 rounded-full blur-[80px] opacity-35 pointer-events-none"
            style={{ background: "oklch(0.58 0.22 295 / 0.5)" }}
            aria-hidden="true"
          />

          {/* Content */}
          <div className="relative z-10">
            <div className="reveal inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-semibold text-white/80 tracking-widest uppercase mb-8">
              <Zap size={10} />
              Start Today
            </div>

            <h2 className="reveal reveal-delay-1 font-display font-black text-4xl sm:text-5xl md:text-6xl text-white tracking-tight mb-5 leading-[0.95]">
              Ready to Build
              <br />
              Something Powerful?
            </h2>

            <p className="reveal reveal-delay-2 text-base sm:text-lg text-white/65 max-w-md mx-auto mb-10">
              Let's turn your vision into a world-class digital experience.
            </p>

            <div className="reveal reveal-delay-3">
              <button
                type="button"
                onClick={scrollToContact}
                className="group inline-flex items-center gap-2 px-8 py-4 rounded-full font-bold text-sm bg-white text-[oklch(0.12_0.06_265)] hover:bg-white/90 transition-all duration-200 shadow-[0_8px_32px_oklch(0_0_0/0.3)] hover:shadow-[0_12px_40px_oklch(0_0_0/0.4)] hover:-translate-y-0.5"
                data-ocid="cta.primary_button"
              >
                Start Your Project
                <ArrowRight
                  size={16}
                  className="group-hover:translate-x-0.5 transition-transform"
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
