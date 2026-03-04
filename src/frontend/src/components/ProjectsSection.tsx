import { ExternalLink, Layers } from "lucide-react";

interface Project {
  name: string;
  description: string;
  category: string;
  categoryColor: string;
  dot: string;
  url: string;
}

const projects: Project[] = [
  {
    name: "MediCare AI",
    description:
      "AI-powered software built to predict diseases early and help users locate nearby hospitals — putting smarter healthcare within reach.",
    category: "Healthcare / AI",
    categoryColor:
      "bg-[oklch(0.55_0.18_155/0.12)] text-[oklch(0.75_0.17_155)] border-[oklch(0.55_0.18_155/0.25)]",
    dot: "oklch(0.65 0.18 155)",
    url: "https://mediassist-ai-9137.onrender.com/",
  },
  {
    name: "Scholario",
    description:
      "A smart study companion that helps students find the best courses and learning resources tailored to their goals.",
    category: "EdTech",
    categoryColor:
      "bg-[oklch(0.62_0.21_253/0.12)] text-[oklch(0.82_0.17_253)] border-[oklch(0.62_0.21_253/0.25)]",
    dot: "oklch(0.72 0.19 253)",
    url: "https://scholario-bay.vercel.app/",
  },
];

export default function ProjectsSection() {
  return (
    <section id="projects" className="relative py-28 px-6 lg:px-8">
      {/* Divider */}
      <div className="section-divider mb-28" aria-hidden="true" />

      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="reveal inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/8 text-xs font-medium text-foreground/50 tracking-widest uppercase mb-6">
            <Layers size={10} />
            Portfolio
          </div>
          <h2 className="reveal reveal-delay-1 font-display font-black text-4xl sm:text-5xl md:text-6xl tracking-tight mb-4">
            Our <span className="gradient-text">Creations</span>
          </h2>
          <p className="reveal reveal-delay-2 text-base sm:text-lg text-foreground/55 max-w-xl mx-auto">
            A glimpse of the digital experiences we've built.
          </p>
        </div>

        {/* Grid — centered for 2 cards */}
        <div className="flex flex-col sm:flex-row justify-center gap-5 max-w-2xl mx-auto">
          {projects.map((project, i) => (
            <article
              key={project.name}
              className={`reveal reveal-delay-${i + 1} glass-card project-card-hover rounded-2xl p-6 flex flex-col gap-4 border border-white/8 group flex-1`}
              data-ocid={`projects.item.${i + 1}`}
            >
              {/* Top row */}
              <div className="flex items-center justify-between">
                <div
                  className="w-8 h-8 rounded-lg"
                  style={{
                    background: `oklch(from ${project.dot} l c h / 0.15)`,
                    boxShadow: `0 0 12px ${project.dot}40`,
                  }}
                  aria-hidden="true"
                >
                  <div
                    className="w-full h-full rounded-lg flex items-center justify-center"
                    style={{ background: `${project.dot}25` }}
                  >
                    <div
                      className="w-2 h-2 rounded-full"
                      style={{ background: project.dot }}
                    />
                  </div>
                </div>
                <span
                  className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-semibold border tracking-wide ${project.categoryColor}`}
                >
                  {project.category}
                </span>
              </div>

              {/* Content */}
              <div className="flex flex-col gap-2 flex-1">
                <h3 className="font-display font-bold text-lg text-foreground tracking-tight">
                  {project.name}
                </h3>
                <p className="text-sm text-foreground/55 leading-relaxed flex-1">
                  {project.description}
                </p>
              </div>

              {/* CTA */}
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-foreground/50 hover:text-foreground/80 transition-colors group-hover:text-brand-blue"
                data-ocid={`projects.item.button.${i + 1}`}
                aria-label={`Visit ${project.name}`}
              >
                <ExternalLink size={12} />
                Visit Website
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
