"use client";

import { Award, Layers, Rocket } from "lucide-react";

export default function CatFramework() {
  const steps = [
    {
      letter: "C",
      title: "Core Fundamentals",
      subtitle: "Establish Rock-Solid Foundations",
      description:
        "We anchor teams in essential principles, technical specifications, and key domain protocols, ensuring complete clarity before coding.",
      icon: Layers,
      accent: "text-blue-500 bg-blue-50 border-blue-100",
      pill: "bg-blue-500 text-white",
    },
    {
      letter: "A",
      title: "Application Workflows",
      subtitle: "Solve Real-World Practical Problems",
      description:
        "Learners build full-featured capstones, run sandbox experiments, and participate in code lab sprints guided by enterprise-grade constraints.",
      icon: Rocket,
      accent: "text-amber-500 bg-amber-50 border-amber-100",
      pill: "bg-amber-500 text-white",
    },
    {
      letter: "T",
      title: "Transformation Outcomes",
      subtitle: "Drive Measurable Impact",
      description:
        "Upskilling culminates in direct business innovation, automated operational flows, higher delivery speed, and certified credentials.",
      icon: Award,
      accent: "text-emerald-500 bg-emerald-50 border-emerald-100",
      pill: "bg-emerald-500 text-white",
    },
  ];

  return (
    <section id="cat" className="bg-white py-16 sm:py-24 scroll-mt-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="rounded-full bg-brand-50 px-3.5 py-1 text-xs font-semibold text-brand-600 border border-brand-100 uppercase tracking-wider">
            Our Pedagogy
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            The CAT Framework
          </h2>
          <p className="mt-4 text-base text-slate-600 sm:text-lg">
            Accredian's structured learning methodology that drives long-term retention and direct operational outcomes.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={idx}
                className="relative overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 p-8 shadow-sm transition-all duration-300 hover:shadow-md hover:bg-white hover:-translate-y-1"
              >
                {/* Visual badge top right */}
                <div className="absolute top-6 right-8 flex items-center justify-center">
                  <span className={`text-4xl font-black tracking-tight opacity-10 select-none`}>
                    0{idx + 1}
                  </span>
                </div>

                <div className="flex items-center gap-4">
                  {/* Big Letter Pill */}
                  <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-2xl font-black ${step.pill}`}>
                    {step.letter}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 leading-tight">
                      {step.title}
                    </h3>
                    <p className="text-xs font-semibold text-slate-400 mt-0.5">
                      {step.subtitle}
                    </p>
                  </div>
                </div>

                <p className="mt-6 text-sm text-slate-500 leading-relaxed">
                  {step.description}
                </p>

                <div className="mt-6 pt-6 border-t border-slate-200 flex items-center gap-3">
                  <div className={`flex h-8 w-8 items-center justify-center rounded-lg border ${step.accent}`}>
                    <Icon className="h-4.5 w-4.5" />
                  </div>
                  <span className="text-xs font-bold text-slate-700">
                    Structured Outcome Driven
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
