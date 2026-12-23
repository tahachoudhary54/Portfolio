"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "About", href: "#about", id: "about" },
  { label: "Projects", href: "#projects", id: "projects" },
  { label: "Skills", href: "#skills", id: "skills" },
  { label: "Achievements", href: "#achievements", id: "achievements" },
  { label: "Process", href: "#process", id: "process" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 48);
      if (y < 120) setActiveId("");
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ["hero", ...NAV_LINKS.map((l) => l.id), "contact"];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          const id = visible[0].target.id;
          setActiveId(id === "hero" ? "" : id);
        }
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: [0, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleLinkClick = (e, href) => {
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      setMenuOpen(false);
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 ${
        scrolled || menuOpen
          ? "bg-[#121110]/95 border-b border-[rgba(239,233,222,0.1)]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12 h-16 flex items-center justify-between gap-6"
      >
        {/* Brand Wordmark + Geometric TC Mark */}
        <a
          href="#hero"
          onClick={(e) => handleLinkClick(e, "#hero")}
          className="inline-flex items-center gap-2.5 text-sm font-medium tracking-[-0.01em] text-[#efe9de] hover:text-[#d4a373] transition-colors duration-200"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 64 64"
            className="w-4 h-4 shrink-0"
            aria-hidden="true"
          >
            <path d="M3 12H26V21.5H19.25V52H9.75V21.5H3V12Z" fill="#efe9de" />
            <path
              d="M58.28 21.22A15.25 15.25 0 1 0 58.28 42.78"
              fill="none"
              stroke="#d4a373"
              strokeWidth="9.5"
              strokeLinecap="round"
            />
          </svg>
          <span>Taha Choudhary</span>
        </a>

        {/* Desktop Links + Primary Contact Action */}
        <div className="hidden md:flex items-center gap-7">
          <ul className="flex items-center gap-6">
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className={`group relative py-1 text-sm transition-colors duration-200 ${
                      isActive
                        ? "text-[#efe9de]"
                        : "text-[#9e978e] hover:text-[#efe9de]"
                    }`}
                  >
                    {link.label}
                    <span
                      className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#d4a373] origin-left transition-transform duration-200 ease-out ${
                        isActive
                          ? "scale-x-100"
                          : "scale-x-0 group-hover:scale-x-100"
                      }`}
                      aria-hidden="true"
                    />
                  </a>
                </li>
              );
            })}
          </ul>

          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, "#contact")}
            className={`rounded-lg px-3.5 py-1.5 text-sm font-medium hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97] transition-[background-color,color,transform] duration-200 ease-out ${
              activeId === "contact"
                ? "bg-[#d4a373] text-[#121110]"
                : "bg-[#efe9de] text-[#121110] hover:bg-[#d4a373]"
            }`}
          >
            Contact
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[rgba(239,233,222,0.14)] bg-[#181715] text-[#efe9de] active:scale-95 transition-transform duration-150"
        >
          {menuOpen ? (
            <X className="w-4 h-4" strokeWidth={1.5} />
          ) : (
            <Menu className="w-4 h-4" strokeWidth={1.5} />
          )}
        </button>
      </nav>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="md:hidden border-t border-[rgba(239,233,222,0.1)] bg-[#121110] px-5 py-5">
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-sm transition-colors duration-200 ${
                      isActive
                        ? "bg-[#181715] text-[#efe9de]"
                        : "text-[#9e978e] hover:text-[#efe9de]"
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span className="w-1.5 h-1.5 rounded-full bg-[#d4a373]" />
                    )}
                  </a>
                </li>
              );
            })}
            <li className="pt-3 mt-2 border-t border-[rgba(239,233,222,0.08)]">
              <a
                href="#contact"
                onClick={(e) => handleLinkClick(e, "#contact")}
                className="block text-center rounded-lg bg-[#efe9de] text-[#121110] px-4 py-2.5 text-sm font-medium hover:bg-[#d4a373] transition-colors duration-200"
              >
                Contact
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
