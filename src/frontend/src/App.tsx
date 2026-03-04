import { Toaster } from "@/components/ui/sonner";
import { useEffect, useState } from "react";
import AboutSection from "./components/AboutSection";
import AdminPage from "./components/AdminPage";
import CTASection from "./components/CTASection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import HeroSection from "./components/HeroSection";
import Navbar from "./components/Navbar";
import ProjectsSection from "./components/ProjectsSection";
import ServicesSection from "./components/ServicesSection";
import VisionSection from "./components/VisionSection";

function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" },
    );

    const elements = document.querySelectorAll(".reveal");
    for (const el of elements) observer.observe(el);

    return () => observer.disconnect();
  }, []);
}

function useMetaTags(isAdmin: boolean) {
  useEffect(() => {
    if (isAdmin) {
      document.title = "Admin Panel — Webzy Builds";
      return;
    }
    document.title = "Webzy Builds — We Build the Web of Tomorrow";
    const desc =
      "Webzy Builds crafts modern, scalable, and beautiful websites that drive results. From MVPs to enterprise platforms — we build the web of tomorrow, today.";

    const setMeta = (name: string, content: string, prop = false) => {
      const attr = prop ? "property" : "name";
      let el = document.querySelector(
        `meta[${attr}="${name}"]`,
      ) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, name);
        document.head.appendChild(el);
      }
      el.content = content;
    };

    setMeta("description", desc);
    setMeta("og:title", "Webzy Builds — We Build the Web of Tomorrow", true);
    setMeta("og:description", desc, true);
    setMeta("og:type", "website", true);
    setMeta("twitter:card", "summary_large_image");
    setMeta("twitter:title", "Webzy Builds — We Build the Web of Tomorrow");
    setMeta("twitter:description", desc);
    setMeta("theme-color", "#0f0f0f");
  }, [isAdmin]);
}

function useCurrentPath() {
  const [path, setPath] = useState(() => window.location.pathname);
  useEffect(() => {
    const onPopstate = () => setPath(window.location.pathname);
    window.addEventListener("popstate", onPopstate);
    return () => window.removeEventListener("popstate", onPopstate);
  }, []);
  return path;
}

export default function App() {
  const path = useCurrentPath();
  const isAdmin = path === "/admin";

  useScrollReveal();
  useMetaTags(isAdmin);

  if (isAdmin) {
    return (
      <>
        <AdminPage />
        <Toaster
          theme="dark"
          toastOptions={{
            style: {
              background: "oklch(0.13 0.006 265)",
              border: "1px solid oklch(1 0 0 / 8%)",
              color: "oklch(0.96 0.01 260)",
            },
          }}
        />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <ServicesSection />
        <VisionSection />
        <CTASection />
        <ContactSection />
      </main>
      <Footer />
      <Toaster
        theme="dark"
        toastOptions={{
          style: {
            background: "oklch(0.13 0.006 265)",
            border: "1px solid oklch(1 0 0 / 8%)",
            color: "oklch(0.96 0.01 260)",
          },
        }}
      />
    </div>
  );
}
