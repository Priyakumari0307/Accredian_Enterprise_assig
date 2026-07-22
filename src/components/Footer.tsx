"use client";

import Link from "next/link";
import { Mail, MapPin, Globe, Linkedin, Twitter, Facebook } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-900 text-slate-400 border-t border-slate-800">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
          {/* Brand Info */}
          <div className="space-y-4">
            <Link href="#home" className="flex items-center gap-1.5 focus:outline-none">
              <span className="text-2xl font-black tracking-tight text-white">
                accredian
              </span>
              <span className="rounded bg-brand-700/50 px-2 py-0.5 text-xs font-semibold text-brand-200 border border-brand-500/20">
                Enterprise
              </span>
            </Link>
            <p className="text-sm leading-relaxed">
              We collaborate with global enterprise entities to assess technology gaps, deliver mentored learning paths, and drive outcome-based innovation at scale.
            </p>
            {/* Social Icons */}
            <div className="flex gap-4">
              <a href="#" className="hover:text-white transition-colors" aria-label="LinkedIn">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-white transition-colors" aria-label="Twitter">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-white transition-colors" aria-label="Facebook">
                <Facebook className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Programs</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <a href="#domains" className="hover:text-white transition-colors">Product Academy</a>
              </li>
              <li>
                <a href="#domains" className="hover:text-white transition-colors">Generative AI</a>
              </li>
              <li>
                <a href="#domains" className="hover:text-white transition-colors">Leadership Academy</a>
              </li>
              <li>
                <a href="#domains" className="hover:text-white transition-colors">Tech & Data Analytics</a>
              </li>
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Company</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-white transition-colors">About Us</a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">Insights Blog</a>
              </li>
              <li>
                <a href="#accredianEdge" className="hover:text-white transition-colors">Why Accredian</a>
              </li>
              <li>
                <Link href="/admin" className="hover:text-white transition-colors">Admin Dashboard</Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Contact Us</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <Mail className="h-5 w-5 text-brand-500 shrink-0 mt-0.5" />
                <a href="mailto:enterprise@accredian.com" className="hover:text-white transition-colors">
                  enterprise@accredian.com
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-5 w-5 text-brand-500 shrink-0 mt-0.5" />
                <span>
                  Accredian Corporate office,
                  Sector 48, Gurugram,
                  Haryana, India.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Globe className="h-5 w-5 text-brand-500 shrink-0 mt-0.5" />
                <a href="https://accredian.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
                  accredian.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright line */}
        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p>© {currentYear} Accredian. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
