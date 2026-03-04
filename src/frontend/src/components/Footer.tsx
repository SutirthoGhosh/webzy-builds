import { Github, Instagram, Linkedin, Twitter } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const socialLinks = [
  {
    label: "Instagram",
    href: "https://instagram.com",
    icon: <Instagram size={18} />,
    ocid: "footer.instagram.link",
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com",
    icon: <Linkedin size={18} />,
    ocid: "footer.linkedin.link",
  },
  {
    label: "GitHub",
    href: "https://github.com",
    icon: <Github size={18} />,
    ocid: "footer.github.link",
  },
  {
    label: "Twitter / X",
    href: "https://twitter.com",
    icon: <Twitter size={18} />,
    ocid: "footer.twitter.link",
  },
];

export default function Footer() {
  const handleNavClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const year = new Date().getFullYear();
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`;

  return (
    <footer className="relative border-t border-white/8 pt-16 pb-10 px-6 lg:px-8">
      {/* Top glow line */}
      <div
        className="section-divider absolute top-0 left-0 right-0"
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <button
              type="button"
              onClick={() => handleNavClick("#home")}
              className="font-display font-black text-2xl gradient-text-bright w-fit text-left"
              data-ocid="footer.brand.link"
              aria-label="Webzy Builds"
            >
              Webzy Builds
            </button>
            <p className="text-sm text-foreground/45 leading-relaxed max-w-xs">
              We Build the Web of Tomorrow. Scalable, beautiful, and
              high-performance digital experiences for the next generation.
            </p>
            {/* Social links */}
            <div className="flex items-center gap-3 mt-2">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-9 h-9 rounded-lg glass-card border border-white/8 flex items-center justify-center text-foreground/45 hover:text-foreground/80 hover:border-white/20 transition-all duration-200"
                  data-ocid={s.ocid}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display font-bold text-sm text-foreground/60 tracking-widest uppercase mb-5">
              Quick Links
            </h3>
            <ul className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                    className="text-sm text-foreground/50 hover:text-foreground/80 transition-colors"
                    data-ocid={`footer.${link.label.toLowerCase()}.link`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-display font-bold text-sm text-foreground/60 tracking-widest uppercase mb-5">
              Contact
            </h3>
            <div className="flex flex-col gap-3 text-sm text-foreground/50">
              <span>hello@webzybuilds.com</span>
              <span>Available Mon – Fri, 9am – 6pm</span>
              <div className="mt-2 inline-flex items-center gap-1.5 text-xs">
                <span
                  className="w-2 h-2 rounded-full bg-[oklch(0.65_0.18_155)] animate-pulse"
                  aria-hidden="true"
                />
                <span className="text-[oklch(0.72_0.17_155)]">
                  Accepting new projects
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-foreground/35">
            © {year} Webzy Builds. All rights reserved.
          </p>
          <p className="text-xs text-foreground/30">
            Built with <span className="text-[oklch(0.7_0.2_15)]">♥</span> using{" "}
            <a
              href={caffeineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground/40 hover:text-foreground/60 transition-colors underline underline-offset-2"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
