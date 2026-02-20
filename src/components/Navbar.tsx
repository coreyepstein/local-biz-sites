"use client";

import { useState } from "react";
import type { BusinessConfig } from "@/config/business";
import type { themes } from "@/config/themes";

type Theme = (typeof themes)[keyof typeof themes];

export function Navbar({
  config,
  theme,
}: {
  config: BusinessConfig;
  theme: Theme;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: "Services", href: "#services" },
    { label: "About", href: "#about" },
    { label: "Reviews", href: "#testimonials" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          <a href="#" className="font-serif text-xl font-bold tracking-tight">
            {config.name}
          </a>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
              >
                {link.label}
              </a>
            ))}
            {config.ctaText && (
              <a
                href={config.ctaLink || `tel:${config.phone}`}
                className={`${theme.buttonBg} ${theme.buttonText} px-5 py-2 rounded-lg text-sm font-medium transition-colors`}
              >
                {config.ctaText}
              </a>
            )}
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {mobileOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden pb-4 border-t border-gray-100">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="block py-3 text-gray-600 hover:text-gray-900"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </a>
            ))}
            {config.ctaText && (
              <a
                href={config.ctaLink || `tel:${config.phone}`}
                className={`${theme.buttonBg} ${theme.buttonText} block text-center px-5 py-3 rounded-lg text-sm font-medium mt-2`}
              >
                {config.ctaText}
              </a>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
