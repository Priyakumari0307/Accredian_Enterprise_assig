"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ArrowRight } from "lucide-react";

interface NavbarProps {
  onEnquireClick: () => void;
}

export default function Navbar({ onEnquireClick }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Determine active section based on scroll position
      const sections = [
        "home",
        "stats",
        "clients",
        "accredianEdge",
        "domains",
        "cat",
        "howItWorks",
        "faqs",
        "testimonials",
      ];

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          // If the top of the section is near the top of the viewport
          if (rect.top <= 120 && rect.bottom >= 120) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "#home", id: "home" },
    { label: "Stats", href: "#stats", id: "stats" },
    { label: "Clients", href: "#clients", id: "clients" },
    { label: "Edge", href: "#accredianEdge", id: "accredianEdge" },
    { label: "Domains", href: "#domains", id: "domains" },
    { label: "CAT", href: "#cat", id: "cat" },
    { label: "Process", href: "#howItWorks", id: "howItWorks" },
    { label: "FAQs", href: "#faqs", id: "faqs" },
    { label: "Reviews", href: "#testimonials", id: "testimonials" },
  ];

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur-md"
          : "bg-white"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <Link href="#home" className="flex items-center gap-1.5 focus:outline-none">
            <span className="text-2xl font-black tracking-tight text-brand-500">
              accredian
            </span>
            <span className="rounded bg-brand-50 px-2 py-0.5 text-xs font-semibold text-brand-600 border border-brand-100">
              Enterprise
            </span>
          </Link>
        </div>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`rounded-full px-3 py-1.5 text-sm font-medium transition-colors duration-200 ${
                activeSection === link.id
                  ? "bg-brand-50 text-brand-600"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA & Admin Button */}
        <div className="hidden lg:flex items-center gap-4">
          <Link
            href="/admin"
            className="text-sm font-medium text-slate-500 hover:text-brand-500 transition-colors"
          >
            Dashboard
          </Link>
          <button
            onClick={onEnquireClick}
            className="flex items-center gap-1.5 rounded-full bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-brand-600 hover:shadow-md active:scale-95 cursor-pointer"
          >
            Enquire Now
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {/* Mobile menu button */}
        <div className="flex lg:hidden items-center gap-3">
          <Link
            href="/admin"
            className="text-xs font-semibold bg-slate-100 text-slate-700 px-2.5 py-1.5 rounded-full hover:bg-slate-200"
          >
            Dashboard
          </Link>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 hover:text-slate-900 focus:outline-none cursor-pointer"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="lg:hidden border-b border-slate-200 bg-white px-4 pt-2 pb-6 shadow-lg animate-in slide-in-from-top duration-200">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`rounded-lg px-4 py-2.5 text-base font-medium transition-colors ${
                  activeSection === link.id
                    ? "bg-brand-50 text-brand-600 font-semibold"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                {link.label}
              </a>
            ))}
            <hr className="my-2 border-slate-100" />
            <button
              onClick={() => {
                setIsOpen(false);
                onEnquireClick();
              }}
              className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-brand-500 py-3 text-base font-semibold text-white shadow hover:bg-brand-600 cursor-pointer"
            >
              Enquire Now
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
