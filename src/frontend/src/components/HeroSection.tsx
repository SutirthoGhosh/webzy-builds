import { ArrowRight, Sparkles } from "lucide-react";

export default function HeroSection() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden hero-mesh noise-overlay"
    >
      {/* Decorative orbs */}
      <div
        className="orb orb-blue w-[600px] h-[600px] -top-32 -left-32 opacity-40"
        aria-hidden="true"
      />
      <div
        className="orb orb-purple w-[500px] h-[500px] -bottom-40 -right-24 opacity-35"
        aria-hidden="true"
      />
      <div
        className="orb orb-blue w-[300px] h-[300px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-15"
        aria-hidden="true"
      />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(oklch(1 0 0) 1px, transparent 1px), linear-gradient(90deg, oklch(1 0 0) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-8 text-center pt-24 pb-16">
        {/* Eyebrow badge */}
        <div className="hero-animate hero-animate-1 inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card border border-white/10 text-xs font-semibold text-foreground/70 mb-8 tracking-widest uppercase">
          <Sparkles size={12} className="text-brand-blue" />
          Web Development Studio
        </div>

        {/* Main heading */}
        <h1 className="hero-animate hero-animate-2 font-display font-black text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[0.92] tracking-tight mb-6">
          <span className="gradient-text-bright">Webzy</span>
          <br />
          <span className="text-foreground">Builds</span>
        </h1>

        {/* Subheading */}
        <p className="hero-animate hero-animate-3 text-lg sm:text-xl md:text-2xl font-medium text-foreground/60 max-w-2xl mx-auto mb-6 leading-relaxed tracking-tight">
          Designing & Developing High-Performance Digital Experiences
        </p>

        {/* Description */}
        <p className="hero-animate hero-animate-3 text-sm sm:text-base text-foreground/45 max-w-xl mx-auto mb-10 leading-relaxed">
          We craft modern, scalable, and beautiful websites that drive results.
          From MVPs to enterprise platforms — we build the web of tomorrow,
          today.
        </p>

        {/* CTA Buttons */}
        <div className="hero-animate hero-animate-4 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => scrollTo("#projects")}
            className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm btn-gradient shadow-glow"
            data-ocid="hero.primary_button"
          >
            View Our Projects
            <ArrowRight
              size={16}
              className="group-hover:translate-x-0.5 transition-transform"
            />
          </button>
          <button
            type="button"
            onClick={() => scrollTo("#contact")}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm glass-card border border-white/15 text-foreground/80 hover:text-foreground hover:border-white/25 transition-all duration-200"
            data-ocid="hero.secondary_button"
          >
            Work With Us
          </button>
        </div>

        {/* Stats row */}
        <div className="hero-animate hero-animate-4 mt-16 grid grid-cols-3 gap-6 max-w-sm mx-auto">
          {[
            { value: "50+", label: "Projects" },
            { value: "30+", label: "Clients" },
            { value: "5★", label: "Rating" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl font-black gradient-text-bright">
                {stat.value}
              </div>
              <div className="text-xs text-foreground/40 mt-0.5 font-medium tracking-wide uppercase">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent pointer-events-none"
        aria-hidden="true"
      />
    </section>
  );
}
