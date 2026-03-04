import { LayoutDashboard, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "navbar-scrolled" : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <button
          type="button"
          onClick={() => handleNavClick("#home")}
          className="font-display font-black text-xl tracking-tight gradient-text-bright"
          data-ocid="nav.link"
          aria-label="Webzy Builds home"
        >
          Webzy Builds
        </button>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className="px-4 py-2 text-sm font-medium text-foreground/70 hover:text-foreground rounded-md transition-colors duration-200 hover:bg-white/5"
                data-ocid={`nav.${link.label.toLowerCase()}.link`}
              >
                {link.label}
              </a>
            </li>
          ))}
          {/* Admin link */}
          <li>
            <a
              href="/admin"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-foreground/40 hover:text-foreground/65 rounded-md transition-colors duration-200 hover:bg-white/4"
              data-ocid="nav.admin.link"
            >
              <LayoutDashboard size={12} />
              Admin
            </a>
          </li>
        </ul>

        {/* Desktop CTA */}
        <button
          type="button"
          onClick={() => handleNavClick("#contact")}
          className="hidden md:inline-flex items-center px-5 py-2 rounded-full text-sm font-semibold btn-gradient"
          data-ocid="nav.cta.button"
        >
          Get in Touch
        </button>

        {/* Mobile Toggle */}
        <button
          type="button"
          className="md:hidden p-2 rounded-md text-foreground/70 hover:text-foreground hover:bg-white/5 transition-colors"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          data-ocid="nav.mobile.toggle"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden glass-card border-b border-white/5 px-6 py-4">
          <ul className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className="block px-4 py-3 text-sm font-medium text-foreground/80 hover:text-foreground rounded-lg hover:bg-white/5 transition-colors"
                  data-ocid={`nav.mobile.${link.label.toLowerCase()}.link`}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="/admin"
                className="flex items-center gap-2 px-4 py-3 text-sm font-medium text-foreground/45 hover:text-foreground/65 rounded-lg hover:bg-white/4 transition-colors"
                data-ocid="nav.mobile.admin.link"
              >
                <LayoutDashboard size={14} />
                Admin Panel
              </a>
            </li>
            <li className="mt-2">
              <button
                type="button"
                onClick={() => handleNavClick("#contact")}
                className="block w-full text-center px-4 py-3 rounded-full text-sm font-semibold btn-gradient"
                data-ocid="nav.mobile.cta.button"
              >
                Get in Touch
              </button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
