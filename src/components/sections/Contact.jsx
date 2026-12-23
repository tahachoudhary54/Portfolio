"use client";

import { useState } from "react";
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
} from "lucide-react";
import { PROFILE } from "@/data/profile";

const CONTACT_LINKS = [
  {
    label: "Email",
    value: PROFILE.socials.email.address,
    href: `mailto:${PROFILE.socials.email.address}`,
    Icon: Mail,
    external: false,
  },
  {
    label: "WhatsApp",
    value: PROFILE.socials.whatsapp.display,
    href: PROFILE.socials.whatsapp.url,
    Icon: MessageCircle,
    external: true,
    tabular: true,
  },
  {
    label: "GitHub",
    value: `@${PROFILE.socials.github.handle}`,
    href: PROFILE.socials.github.url,
    Icon: Github,
    external: true,
  },
  {
    label: "LinkedIn",
    value: "Taha Choudhary",
    href: PROFILE.socials.linkedin.url,
    Icon: Linkedin,
    external: true,
  },
  {
    label: "Instagram",
    value: PROFILE.socials.instagram.handle,
    href: PROFILE.socials.instagram.url,
    Icon: Instagram,
    external: true,
  },
];

export function Contact() {
  const [copied, setCopied] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.socials.email.address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard permission is unavailable
    }
  };

  return (
    <footer
      id="contact"
      className="relative pt-20 sm:pt-28 pb-12 border-t border-[rgba(239,233,222,0.09)] px-5 sm:px-8 md:px-12"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pb-16 sm:pb-20 border-b border-[rgba(239,233,222,0.09)] reveal-block items-start">
          {/* Left Column: Heading, Specific Context & Primary Actions */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="w-6 h-[2px] bg-[#d4a373]" aria-hidden="true" />
                <p className="font-mono text-xs text-[#efe9de]/80 tabular-nums">
                  <span className="text-[#d4a373] font-medium">06</span>
                  <span className="mx-2 text-[#9e978e]/50">/</span>
                  <span>Get in touch · Mumbai, India</span>
                </p>
              </div>
              <h2 className="font-sans font-semibold text-4xl sm:text-5xl md:text-[3.5rem] tracking-[-0.03em] leading-[1.03] text-[#faf8f5] mb-5">
                Have an idea?
                <br />
                Let&apos;s build it
              </h2>
              <p className="text-base leading-relaxed text-[#9e978e] max-w-md">
                Open to frontend engineering internships, Next.js product builds,
                and AI/UI collaborations from Mumbai.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${PROFILE.socials.email.address}`}
                className="group/btn inline-flex items-center gap-2 rounded-lg bg-[#efe9de] text-[#121110] px-5 py-3 text-sm font-medium hover:bg-[#d4a373] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-[background-color,color,transform] duration-200 ease-out"
              >
                Send an email
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 ease-out group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" strokeWidth={1.5} />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-lg border border-[rgba(239,233,222,0.14)] bg-[#181715] text-[#efe9de] px-4 py-3 text-sm font-medium hover:border-[rgba(212,163,115,0.45)] hover:text-[#d4a373] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-[border-color,color,transform] duration-200 ease-out"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[#d4a373]" strokeWidth={1.5} />
                    Copied email
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[#9e978e]" strokeWidth={1.5} />
                    Copy email
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right Column: Structured Channels Card */}
          <div className="lg:col-span-6">
            <div className="rounded-xl border border-[rgba(239,233,222,0.1)] bg-[#181715] overflow-hidden">
              <div className="px-5 py-3.5 border-b border-[rgba(239,233,222,0.08)]">
                <span className="font-mono text-xs text-[#9e978e]">
                  Direct channels
                </span>
              </div>

              <div className="divide-y divide-[rgba(239,233,222,0.08)]">
                {CONTACT_LINKS.map(({ label, value, href, Icon, external, tabular }) => (
                  <a
                    key={label}
                    href={href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    className="group px-5 py-4 flex items-center justify-between gap-4 hover:bg-[rgba(239,233,222,0.03)] transition-colors duration-200"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Icon
                        className="w-4 h-4 text-[#9e978e] shrink-0"
                        strokeWidth={1.5}
                      />
                      <span className="text-xs text-[#9e978e] w-20 shrink-0">
                        {label}
                      </span>
                      <span
                        className={`text-sm text-[#efe9de] truncate group-hover:text-[#d4a373] transition-colors duration-200 ${
                          tabular ? "tabular-nums" : ""
                        }`}
                      >
                        {value}
                      </span>
                    </div>
                    <ArrowUpRight
                      className="w-4 h-4 text-[#9e978e] group-hover:text-[#d4a373] shrink-0 transition-colors duration-200"
                      strokeWidth={1.5}
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
            <span className="font-medium text-[#efe9de]">
              &copy; 2026 Taha Choudhary
            </span>
            <span className="text-[#9e978e]/40" aria-hidden="true">
              /
            </span>
            <span className="text-[#9e978e]">Mumbai, India</span>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-5 text-xs text-[#9e978e]"
          >
            <a href="#about" className="hover:text-[#efe9de] transition-colors duration-200">
              About
            </a>
            <a href="#projects" className="hover:text-[#efe9de] transition-colors duration-200">
              Projects
            </a>
            <a href="#skills" className="hover:text-[#efe9de] transition-colors duration-200">
              Skills
            </a>
            <a href="#achievements" className="hover:text-[#efe9de] transition-colors duration-200">
              Achievements
            </a>
          </nav>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="group/top inline-flex items-center gap-2 text-xs font-medium text-[#efe9de] rounded-lg border border-[rgba(239,233,222,0.14)] bg-[#181715] px-4 py-2.5 hover:bg-[#efe9de] hover:text-[#121110] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-[background-color,color,transform] duration-200 ease-out"
          >
            Back to top
            <ArrowUp className="w-3.5 h-3.5 transition-transform duration-200 ease-out group-hover/top:-translate-y-0.5" strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </footer>
  );
}
