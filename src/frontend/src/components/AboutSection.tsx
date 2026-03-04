import { User } from "lucide-react";

const team = [
  {
    name: "Sutirtho Ghosh",
    title: "Founder",
    color: "blue",
    description:
      "Visionary builder with 4+ years crafting digital products. The founding force behind Webzy Builds.",
    initial: "SG",
  },
  {
    name: "Sutirtho Ghosh",
    title: "Current CEO",
    color: "purple",
    description:
      "Strategic leader driving Webzy Builds' growth and client partnerships across global markets.",
    initial: "SG",
  },
  {
    name: "Aryan Bhattacharjee",
    title: "Co-Founder",
    color: "blue",
    description:
      "Full-stack architect and design thinker who shapes the technical DNA of every Webzy project.",
    initial: "AB",
  },
];

const colorMap = {
  blue: {
    badge:
      "bg-[oklch(0.62_0.21_253/0.12)] text-[oklch(0.82_0.17_253)] border-[oklch(0.62_0.21_253/0.25)]",
    avatar: "bg-[oklch(0.62_0.21_253/0.15)] text-[oklch(0.82_0.17_253)]",
    glow: "hover:shadow-[0_20px_60px_oklch(0.45_0.18_253/0.18),0_8px_24px_oklch(0_0_0/0.4)]",
    border: "hover:border-[oklch(0.62_0.21_253/0.35)]",
  },
  purple: {
    badge:
      "bg-[oklch(0.58_0.22_295/0.12)] text-[oklch(0.8_0.2_295)] border-[oklch(0.58_0.22_295/0.25)]",
    avatar: "bg-[oklch(0.58_0.22_295/0.15)] text-[oklch(0.8_0.2_295)]",
    glow: "hover:shadow-[0_20px_60px_oklch(0.45_0.2_295/0.18),0_8px_24px_oklch(0_0_0/0.4)]",
    border: "hover:border-[oklch(0.58_0.22_295/0.35)]",
  },
};

export default function AboutSection() {
  return (
    <section id="about" className="relative py-28 px-6 lg:px-8">
      {/* Subtle top glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-16 bg-gradient-to-b from-transparent via-white/10 to-transparent"
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-20">
          <div className="reveal inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/8 text-xs font-medium text-foreground/50 tracking-widest uppercase mb-6">
            <User size={10} />
            About Us
          </div>
          <h2 className="reveal reveal-delay-1 font-display font-black text-4xl sm:text-5xl md:text-6xl tracking-tight mb-6">
            About <span className="gradient-text">Webzy Builds</span>
          </h2>
          <p className="reveal reveal-delay-2 text-base sm:text-lg text-foreground/55 max-w-2xl mx-auto leading-relaxed">
            Webzy Builds is a modern web development brand laser-focused on
            creating scalable, responsive, and high-performance digital
            experiences. We partner with startups and businesses to turn bold
            ideas into polished, powerful products.
          </p>
        </div>

        {/* Team cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {team.map((member, i) => {
            const colors = colorMap[member.color as keyof typeof colorMap];
            return (
              <div
                key={member.name}
                className={`reveal reveal-delay-${i + 2} glass-card glass-card-hover rounded-2xl p-7 flex flex-col gap-5 cursor-default border border-white/8 ${colors.glow} ${colors.border} transition-all duration-300`}
                data-ocid={`about.item.${i + 1}`}
              >
                {/* Avatar */}
                <div
                  className={`w-14 h-14 rounded-xl flex items-center justify-center text-lg font-black ${colors.avatar} font-display`}
                >
                  {member.initial}
                </div>

                {/* Info */}
                <div className="flex flex-col gap-2 flex-1">
                  <span
                    className={`inline-flex self-start px-3 py-0.5 rounded-full text-xs font-semibold border tracking-wide ${colors.badge}`}
                  >
                    {member.title}
                  </span>
                  <h3 className="font-display font-bold text-xl text-foreground tracking-tight">
                    {member.name}
                  </h3>
                  <p className="text-sm text-foreground/55 leading-relaxed">
                    {member.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
