"use client";

import { motion } from "framer-motion";
import { Zap, Twitter, Github, Instagram, Linkedin, Mail } from "lucide-react";

const footerLinks = {
  Apps: [
    { label: "FlowAI", href: "https://flowai.app" },
    { label: "BrainVault", href: "https://brainvault.app" },
    { label: "FocusGuard", href: "https://focusguard.app" },
    { label: "ReflectAI", href: "https://reflectai.app" },
    { label: "QueueIQ", href: "https://queueiq.app" },
    { label: "WorkspaceAI", href: "https://workspaceai.app" },
  ],
  Directories: [
    { label: "Recovery Roots", href: "https://recoveryroots.community" },
    { label: "VC Shine", href: "https://vcshine.org" },
    { label: "Submit a Listing", href: "mailto:hello@evolvesmarter.io" },
  ],
  Agency: [
    { label: "AI Voice Agents", href: "#agency" },
    { label: "Smart Websites", href: "#agency" },
    { label: "Automation", href: "#agency" },
    { label: "Book a Call", href: "mailto:hello@evolvesmarter.io" },
    { label: "Mission Control", href: "#mission-control" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "Cookie Policy", href: "#" },
    { label: "Contact Us", href: "mailto:hello@evolvesmarter.io" },
  ],
};

const socialLinks = [
  { icon: Twitter, href: "https://twitter.com/evolvesmarter", label: "Twitter" },
  { icon: Instagram, href: "https://instagram.com/evolvesmarter", label: "Instagram" },
  { icon: Linkedin, href: "https://linkedin.com/company/evolvesmarter", label: "LinkedIn" },
  { icon: Github, href: "https://github.com/evolvesmarter", label: "GitHub" },
  { icon: Mail, href: "mailto:hello@evolvesmarter.io", label: "Email" },
];

export default function Footer() {
  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      const id = href.replace("#", "");
      if (id) {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }
  };

  return (
    <footer className="bg-dark-bg border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Top row */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 mb-12">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <a
              href="#"
              onClick={(e) => handleNavClick(e, "#")}
              className="flex items-center gap-2 font-bold text-xl text-white hover:opacity-80 transition-opacity mb-4"
            >
              <Zap className="w-6 h-6 text-electric-blue fill-electric-blue" />
              <span>Evolve Smarter</span>
            </a>
            <p className="text-white/40 text-sm leading-relaxed mb-6">
              The AI-powered ecosystem building the future of business, one app
              at a time.
            </p>

            {/* Social icons */}
            <div className="flex gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  whileHover={{ scale: 1.2, color: "#0066FF" }}
                  className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white/40 hover:text-electric-blue hover:border-electric-blue/30 transition-all duration-200"
                >
                  <Icon className="w-4 h-4" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">
                {category}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target={
                        link.href.startsWith("http") ? "_blank" : undefined
                      }
                      rel={
                        link.href.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      onClick={
                        link.href.startsWith("#")
                          ? (e) => handleNavClick(e, link.href)
                          : undefined
                      }
                      className="text-white/40 text-sm hover:text-white transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-white/5 pt-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-white/30 text-sm text-center sm:text-left">
              © 2026 Evolve Smarter. Built with AI. 🤖
            </p>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-neon animate-pulse" />
              <span className="text-white/30 text-sm">
                All systems operational
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
