import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  AlertCircle,
  CheckCircle,
  Loader2,
  Mail,
  MessageSquare,
  Send,
} from "lucide-react";
import { useState } from "react";
import { useActor } from "../hooks/useActor";

type Status = "idle" | "loading" | "success" | "error";

export default function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const { actor } = useActor();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !message.trim()) {
      setErrorMsg("Please fill in all fields.");
      setStatus("error");
      return;
    }

    if (!actor) {
      setErrorMsg("Unable to connect to the server. Please try again.");
      setStatus("error");
      return;
    }

    setStatus("loading");
    setErrorMsg("");

    try {
      await actor.submitInquiry(name.trim(), email.trim(), message.trim());
      setStatus("success");
      setName("");
      setEmail("");
      setMessage("");
    } catch (err) {
      console.error(err);
      setErrorMsg("Something went wrong. Please try again.");
      setStatus("error");
    }
  };

  const resetForm = () => {
    setStatus("idle");
    setErrorMsg("");
  };

  return (
    <section id="contact" className="relative py-28 px-6 lg:px-8">
      {/* Divider */}
      <div className="section-divider mb-28" aria-hidden="true" />

      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="reveal inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/8 text-xs font-medium text-foreground/50 tracking-widest uppercase mb-6">
            <MessageSquare size={10} />
            Contact
          </div>
          <h2 className="reveal reveal-delay-1 font-display font-black text-4xl sm:text-5xl md:text-6xl tracking-tight mb-4">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <p className="reveal reveal-delay-2 text-base text-foreground/55 max-w-md mx-auto">
            Have a project in mind? We'd love to hear about it. Let's build
            something great together.
          </p>
        </div>

        {/* Contact form card */}
        <div className="reveal reveal-delay-2 glass-card rounded-3xl p-8 md:p-10 border border-white/8">
          {/* Success state */}
          {status === "success" && (
            <div
              className="flex flex-col items-center justify-center gap-4 py-8 text-center"
              data-ocid="contact.success_state"
            >
              <div className="w-16 h-16 rounded-full flex items-center justify-center bg-[oklch(0.55_0.18_155/0.12)] border border-[oklch(0.55_0.18_155/0.3)]">
                <CheckCircle
                  size={32}
                  className="text-[oklch(0.72_0.17_155)]"
                />
              </div>
              <div>
                <h3 className="font-display font-bold text-xl text-foreground mb-2">
                  Message Sent!
                </h3>
                <p className="text-sm text-foreground/55">
                  Thanks for reaching out. We'll get back to you within 24
                  hours.
                </p>
              </div>
              <button
                type="button"
                onClick={resetForm}
                className="mt-2 text-sm font-semibold gradient-text hover:opacity-80 transition-opacity"
                data-ocid="contact.success.button"
              >
                Send another message
              </button>
            </div>
          )}

          {/* Form */}
          {status !== "success" && (
            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-5"
              noValidate
            >
              {/* Name field */}
              <div className="flex flex-col gap-2">
                <Label
                  htmlFor="contact-name"
                  className="text-sm font-medium text-foreground/70"
                >
                  Full Name
                </Label>
                <Input
                  id="contact-name"
                  type="text"
                  placeholder="Alex Rivera"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  disabled={status === "loading"}
                  className="bg-white/5 border-white/10 focus:border-brand-blue/50 focus:ring-brand-blue/20 placeholder:text-foreground/25 h-11 rounded-xl"
                  autoComplete="name"
                  required
                  data-ocid="contact.input"
                />
              </div>

              {/* Email field */}
              <div className="flex flex-col gap-2">
                <Label
                  htmlFor="contact-email"
                  className="text-sm font-medium text-foreground/70"
                >
                  Email Address
                </Label>
                <div className="relative">
                  <Mail
                    size={15}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-foreground/30 pointer-events-none"
                  />
                  <Input
                    id="contact-email"
                    type="email"
                    placeholder="you@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={status === "loading"}
                    className="bg-white/5 border-white/10 focus:border-brand-blue/50 focus:ring-brand-blue/20 placeholder:text-foreground/25 h-11 rounded-xl pl-10"
                    autoComplete="email"
                    required
                    data-ocid="contact.email.input"
                  />
                </div>
              </div>

              {/* Message field */}
              <div className="flex flex-col gap-2">
                <Label
                  htmlFor="contact-message"
                  className="text-sm font-medium text-foreground/70"
                >
                  Message
                </Label>
                <Textarea
                  id="contact-message"
                  placeholder="Tell us about your project, goals, and timeline..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  disabled={status === "loading"}
                  rows={5}
                  className="bg-white/5 border-white/10 focus:border-brand-blue/50 focus:ring-brand-blue/20 placeholder:text-foreground/25 rounded-xl resize-none"
                  required
                  data-ocid="contact.textarea"
                />
              </div>

              {/* Error state */}
              {status === "error" && (
                <div
                  className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-[oklch(0.62_0.22_27/0.1)] border border-[oklch(0.62_0.22_27/0.25)] text-[oklch(0.78_0.18_27)]"
                  data-ocid="contact.error_state"
                  role="alert"
                >
                  <AlertCircle size={15} className="shrink-0" />
                  <p className="text-sm font-medium">{errorMsg}</p>
                </div>
              )}

              {/* Submit button */}
              <button
                type="submit"
                disabled={status === "loading"}
                className="w-full inline-flex items-center justify-center gap-2 h-12 rounded-xl font-semibold text-sm btn-gradient disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none mt-1"
                data-ocid="contact.submit_button"
              >
                {status === "loading" ? (
                  <>
                    <span data-ocid="contact.loading_state">
                      <Loader2 size={16} className="animate-spin" />
                    </span>
                    Sending...
                  </>
                ) : (
                  <>
                    <Send size={15} />
                    Send Message
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
