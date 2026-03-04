import { Brain, Code2, Palette, Rocket, ShoppingCart } from "lucide-react";

interface Service {
  icon: React.ReactNode;
  title: string;
  description: string;
  color: string;
}

const services: Service[] = [
  {
    icon: <Code2 size={24} />,
    title: "Custom Website Development",
    description:
      "Pixel-perfect, performant websites tailored to your brand and goals. We engineer for speed, accessibility, and long-term scalability.",
    color: "blue",
  },
  {
    icon: <Rocket size={24} />,
    title: "Startup MVP Development",
    description:
      "Go from idea to live product fast with lean, scalable MVPs. We help you validate, iterate, and ship — without the bloat.",
    color: "purple",
  },
  {
    icon: <Palette size={24} />,
    title: "UI/UX Design",
    description:
      "Beautiful, intuitive interfaces designed to convert and delight. Every pixel is intentional, every flow is user-tested.",
    color: "blue",
  },
  {
    icon: <ShoppingCart size={24} />,
    title: "E-Commerce Development",
    description:
      "Scalable online stores built for speed, conversions, and growth. From product pages to checkout — we optimize every step.",
    color: "purple",
  },
  {
    icon: <Brain size={24} />,
    title: "AI-Integrated Web Apps",
    description:
      "Smart web applications powered by AI to automate and elevate your business. We integrate LLMs, recommendation engines, and more.",
    color: "blue",
  },
];

const iconStyles = {
  blue: {
    wrapper:
      "bg-[oklch(0.62_0.21_253/0.1)] text-[oklch(0.72_0.19_253)] border border-[oklch(0.62_0.21_253/0.2)]",
    hover:
      "group-hover:bg-[oklch(0.62_0.21_253/0.18)] group-hover:border-[oklch(0.62_0.21_253/0.4)]",
    glow: "group-hover:shadow-[0_20px_50px_oklch(0.45_0.18_253/0.18),0_8px_24px_oklch(0_0_0/0.5)]",
    border: "group-hover:border-[oklch(0.62_0.21_253/0.3)]",
  },
  purple: {
    wrapper:
      "bg-[oklch(0.58_0.22_295/0.1)] text-[oklch(0.72_0.2_295)] border border-[oklch(0.58_0.22_295/0.2)]",
    hover:
      "group-hover:bg-[oklch(0.58_0.22_295/0.18)] group-hover:border-[oklch(0.58_0.22_295/0.4)]",
    glow: "group-hover:shadow-[0_20px_50px_oklch(0.45_0.2_295/0.18),0_8px_24px_oklch(0_0_0/0.5)]",
    border: "group-hover:border-[oklch(0.58_0.22_295/0.3)]",
  },
};

export default function ServicesSection() {
  return (
    <section id="services" className="relative py-28 px-6 lg:px-8">
      {/* Divider */}
      <div className="section-divider mb-28" aria-hidden="true" />

      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="reveal inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/8 text-xs font-medium text-foreground/50 tracking-widest uppercase mb-6">
            <Code2 size={10} />
            Services
          </div>
          <h2 className="reveal reveal-delay-1 font-display font-black text-4xl sm:text-5xl md:text-6xl tracking-tight mb-4">
            What We <span className="gradient-text">Offer</span>
          </h2>
          <p className="reveal reveal-delay-2 text-base sm:text-lg text-foreground/55 max-w-xl mx-auto">
            End-to-end digital solutions for every stage of your growth.
          </p>
        </div>

        {/* Services grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service, i) => {
            const styles = iconStyles[service.color as keyof typeof iconStyles];
            return (
              <div
                key={service.title}
                className={`reveal reveal-delay-${Math.min(i + 1, 6)} group glass-card rounded-2xl p-7 flex flex-col gap-5 border border-white/8 transition-all duration-300 cursor-default ${styles.glow} ${styles.border}`}
                data-ocid={`services.item.${i + 1}`}
              >
                {/* Icon */}
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 ${styles.wrapper} ${styles.hover}`}
                  aria-hidden="true"
                >
                  {service.icon}
                </div>

                {/* Content */}
                <div className="flex flex-col gap-2">
                  <h3 className="font-display font-bold text-base text-foreground tracking-tight leading-snug">
                    {service.title}
                  </h3>
                  <p className="text-sm text-foreground/50 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            );
          })}

          {/* Empty filler card — subtle CTA */}
          <div className="reveal reveal-delay-6 glass-card rounded-2xl p-7 flex flex-col items-center justify-center gap-3 border border-white/5 border-dashed text-center">
            <p className="text-sm text-foreground/35 font-medium">
              Need something custom?
            </p>
            <button
              type="button"
              onClick={() => {
                document
                  .querySelector("#contact")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="text-xs font-semibold gradient-text hover:opacity-80 transition-opacity"
              data-ocid="services.custom.button"
            >
              Let's talk →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
