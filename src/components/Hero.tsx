"use client";

import { Sparkles, ArrowRight, ShieldCheck, Zap, Globe } from "lucide-react";

interface HeroProps {
  onEnquireClick: () => void;
}

export default function Hero({ onEnquireClick }: HeroProps) {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-white pt-16 pb-20 sm:pt-24 sm:pb-28 lg:pt-32 lg:pb-36"
    >
      {/* Background graphic elements */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:24px_24px] opacity-60"></div>
      <div className="absolute top-1/4 right-0 -z-10 h-72 w-72 rounded-full bg-brand-200/40 blur-3xl"></div>
      <div className="absolute bottom-10 left-10 -z-10 h-96 w-96 rounded-full bg-brand-100/30 blur-3xl"></div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* Text Content */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            {/* Tag badge */}
            <div className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3.5 py-1.5 text-xs font-semibold text-brand-600 border border-brand-100">
              <Sparkles className="h-3.5 w-3.5 fill-brand-200 animate-pulse" />
              Trusted Next-Gen Upskilling Partner
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl md:text-6xl lg:leading-[1.1]">
              Next-Gen Expertise for Your <span className="text-brand-500">Enterprise</span>
            </h1>

            {/* Subheading */}
            <p className="mx-auto max-w-2xl text-lg text-slate-600 sm:text-xl lg:mx-0">
              Cultivate high-performance teams through expert learning. Drive digital transformation, operations excellence, and Gen-AI mastery designed specifically for industry leaders.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start">
              <button
                onClick={onEnquireClick}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-brand-500 px-8 py-4 text-base font-bold text-white shadow-lg transition-all duration-200 hover:bg-brand-600 hover:shadow-xl active:scale-95 sm:w-auto cursor-pointer"
              >
                Enquire Now
                <ArrowRight className="h-5 w-5" />
              </button>
              <a
                href="#howItWorks"
                className="flex w-full items-center justify-center gap-1 rounded-full border border-slate-200 bg-white px-8 py-4 text-base font-semibold text-slate-700 shadow-sm transition-all duration-200 hover:bg-slate-50 sm:w-auto"
              >
                Explore Process
              </a>
            </div>

            {/* Value Props Grid */}
            <div className="pt-6 grid grid-cols-3 gap-4 border-t border-slate-100">
              <div className="flex flex-col items-center lg:items-start">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <p className="mt-2 text-xs font-semibold text-slate-800">100% Customized</p>
                <p className="text-[10px] text-slate-500 text-center lg:text-left">Tailored Syllabus</p>
              </div>
              <div className="flex flex-col items-center lg:items-start">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-50 text-amber-600">
                  <Zap className="h-6 w-6" />
                </div>
                <p className="mt-2 text-xs font-semibold text-slate-800">Mentored Learning</p>
                <p className="text-[10px] text-slate-500 text-center lg:text-left">By Industry Experts</p>
              </div>
              <div className="flex flex-col items-center lg:items-start">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
                  <Globe className="h-6 w-6" />
                </div>
                <p className="mt-2 text-xs font-semibold text-slate-800">Flexible Delivery</p>
                <p className="text-[10px] text-slate-500 text-center lg:text-left">Online or In-Person</p>
              </div>
            </div>
          </div>

          {/* Graphic Side */}
          <div className="lg:col-span-5 relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[420px] rounded-3xl border border-slate-100 bg-white p-6 shadow-2xl transition-all duration-500 hover:rotate-1">
              <div className="absolute top-2 left-4 flex gap-1.5">
                <span className="h-3 w-3 rounded-full bg-rose-400"></span>
                <span className="h-3 w-3 rounded-full bg-amber-400"></span>
                <span className="h-3 w-3 rounded-full bg-emerald-400"></span>
              </div>
              <div className="mt-4 rounded-2xl bg-brand-900 p-6 text-slate-200">
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-brand-200 font-mono">module.json</span>
                    <span className="h-1 flex-1 border-b border-slate-800"></span>
                  </div>
                  <h3 className="text-xl font-bold text-white">GenAI & Tech Upskilling</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    Accredian collaborates with Fortune 500 enterprises to evaluate talent gaps, construct targeted curriculums, and deliver outcomes that align with your business milestones.
                  </p>
                  <div className="rounded-lg bg-brand-700/30 border border-brand-500/20 p-3 flex justify-between items-center text-xs">
                    <div>
                      <p className="font-semibold text-brand-200">Active Cohorts</p>
                      <p className="text-white font-bold">14 Teams Live</p>
                    </div>
                    <div className="h-2 w-2 rounded-full bg-emerald-400 animate-ping"></div>
                  </div>
                </div>
              </div>

              {/* Decorative elements overlay */}
              <div className="absolute -bottom-6 -left-6 rounded-2xl bg-white p-4 shadow-lg border border-slate-100 flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-brand-500 flex items-center justify-center text-white font-bold">
                  ★
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-800">Top Corporate Rating</p>
                  <p className="text-[10px] text-slate-500">4.8/5 Customer Rating</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
