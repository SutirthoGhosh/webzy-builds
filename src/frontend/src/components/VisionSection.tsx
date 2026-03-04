import { Eye } from "lucide-react";

export default function VisionSection() {
  return (
    <section className="relative py-28 px-6 lg:px-8 overflow-hidden">
      {/* Divider */}
      <div className="section-divider mb-28" aria-hidden="true" />

      {/* Orbs */}
      <div
        className="absolute top-1/2 left-0 -translate-y-1/2 w-[400px] h-[400px] orb orb-blue opacity-20 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute top-1/2 right-0 -translate-y-1/2 w-[350px] h-[350px] orb orb-purple opacity-18 pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-5xl mx-auto text-center relative z-10">
        {/* Label */}
        <div className="reveal inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/8 text-xs font-medium text-foreground/50 tracking-widest uppercase mb-8">
          <Eye size={10} />
          Our Vision
        </div>

        <h2 className="reveal reveal-delay-1 font-display font-black text-4xl sm:text-5xl md:text-6xl tracking-tight mb-16 gradient-text">
          Our Vision
        </h2>

        {/* Quote */}
        <div className="relative">
          {/* Decorative opening quote */}
          <span
            className="absolute -top-8 -left-4 md:-left-12 font-display text-[10rem] md:text-[14rem] font-black leading-none select-none pointer-events-none text-foreground/[0.025] z-0"
            aria-hidden="true"
          >
            "
          </span>

          <blockquote className="reveal reveal-delay-2 relative z-10">
            <p className="font-display font-black text-2xl sm:text-3xl md:text-4xl lg:text-5xl leading-tight tracking-tight gradient-text-bright max-w-4xl mx-auto">
              To build scalable digital ecosystems that empower the next
              generation of startups to dominate the internet — one powerful
              website at a time.
            </p>
          </blockquote>

          {/* Decorative closing quote */}
          <span
            className="absolute -bottom-16 -right-4 md:-right-12 font-display text-[10rem] md:text-[14rem] font-black leading-none select-none pointer-events-none text-foreground/[0.025] z-0"
            aria-hidden="true"
          >
            "
          </span>
        </div>

        {/* Attribution */}
        <div className="reveal reveal-delay-3 mt-12 flex items-center justify-center gap-3">
          <div className="h-px w-12 bg-gradient-to-r from-transparent to-foreground/20" />
          <span className="text-sm text-foreground/40 font-medium tracking-wide">
            Webzy Builds · Est. 2024
          </span>
          <div className="h-px w-12 bg-gradient-to-l from-transparent to-foreground/20" />
        </div>
      </div>
    </section>
  );
}
