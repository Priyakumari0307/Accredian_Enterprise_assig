"use client";

import { BarChart, Edit3, ShieldAlert } from "lucide-react";

export default function HowItWorks() {
  const steps = [
    {
      step: 1,
      title: "Skill Gap Analysis",
      description: "We analyze technical roles and identify core upskilling metrics that directly impact your company goals.",
      icon: ShieldAlert,
      color: "text-blue-500 bg-blue-50 border-blue-100",
    },
    {
      step: 2,
      title: "Customized Training Plan",
      description: "Our instructors construct custom modules, workshops, and project constraints tailored to your tech stack.",
      icon: Edit3,
      color: "text-purple-500 bg-purple-50 border-purple-100",
    },
    {
      step: 3,
      title: "Flexible Program Delivery",
      description: "We launch dynamic cohort groups led by mentors, providing continuous analytics on developer progression.",
      icon: BarChart,
      color: "text-emerald-500 bg-emerald-50 border-emerald-100",
    },
  ];

  return (
    <section id="howItWorks" className="bg-slate-50 py-16 sm:py-24 border-y border-slate-100 scroll-mt-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="rounded-full bg-brand-50 px-3.5 py-1 text-xs font-semibold text-brand-600 border border-brand-100 uppercase tracking-wider">
            Engagement Model
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Structured Three-Step Approach
          </h2>
          <p className="mt-4 text-base text-slate-600 sm:text-lg">
            We partner closely with your team to deliver seamless training programs from start to finish.
          </p>
        </div>

        <div className="relative mt-16 max-w-5xl mx-auto sm:mt-20">
          {/* Connector line (Desktop only) */}
          <div className="absolute top-1/2 left-4 right-4 hidden h-0.5 -translate-y-1/2 bg-slate-200 lg:block -z-0"></div>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-3 relative z-10">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <div key={step.step} className="flex flex-col items-center text-center group">
                  {/* Step Number Circle */}
                  <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-white border border-slate-200 shadow-md transition-all duration-300 group-hover:scale-110">
                    <span className="absolute -top-1.5 -right-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-brand-500 text-xs font-bold text-white shadow-sm">
                      {step.step}
                    </span>
                    <div className={`flex h-12 w-12 items-center justify-center rounded-full border ${step.color}`}>
                      <Icon className="h-5.5 w-5.5" />
                    </div>
                  </div>

                  <h3 className="mt-6 text-xl font-bold text-slate-950">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm text-slate-500 leading-relaxed max-w-xs">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
