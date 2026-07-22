"use client";

import { Award, Compass, BookOpen, Layers, BarChart3, Users } from "lucide-react";

export default function Edge() {
  const features = [
    {
      name: "Custom Curriculum",
      description: "We tailor every module, case study, and project to address your company's specific objectives and technology stack.",
      icon: BookOpen,
      color: "text-blue-600 bg-blue-50 border-blue-100",
    },
    {
      name: "Industry Mentors",
      description: "Programs are designed and facilitated by working experts, directors, and researchers with rich corporate experience.",
      icon: Users,
      color: "text-purple-600 bg-purple-50 border-purple-100",
    },
    {
      name: "CAT Framework Integration",
      description: "Our signature pedagogy combines Core fundamentals, Application workshops, and Transformation outcomes.",
      icon: Compass,
      color: "text-amber-600 bg-amber-50 border-amber-100",
    },
    {
      name: "Flexible Modality",
      description: "Learn in formats that fit your schedule—choose between full online delivery, on-site bootcamps, or hybrid sessions.",
      icon: Layers,
      color: "text-emerald-600 bg-emerald-50 border-emerald-100",
    },
    {
      name: "Progress Dashboards",
      description: "Monitor candidate engagement, module submissions, project grades, and overall skill growth in real-time.",
      icon: BarChart3,
      color: "text-rose-600 bg-rose-50 border-rose-100",
    },
    {
      name: "Accredited Certifications",
      description: "Learners receive career-boosting credentials recognized by top global tech firms and professional associations.",
      icon: Award,
      color: "text-cyan-600 bg-cyan-50 border-cyan-100",
    },
  ];

  return (
    <section id="accredianEdge" className="bg-slate-50 py-16 sm:py-24 border-b border-slate-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="rounded-full bg-brand-50 px-3.5 py-1 text-xs font-semibold text-brand-600 border border-brand-100 uppercase tracking-wider">
            Accredian Edge
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Why Top Enterprises Choose Us
          </h2>
          <p className="mt-4 text-base text-slate-600 sm:text-lg">
            We provide a strategic, metrics-driven upskilling system designed to cultivate internal talent and drive organizational innovation.
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-5xl sm:mt-20">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.name}
                  className="group relative rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:border-slate-300 hover:shadow-md hover:-translate-y-1"
                >
                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl border ${feature.color}`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-slate-900 group-hover:text-brand-500 transition-colors">
                    {feature.name}
                  </h3>
                  <p className="mt-2 text-sm text-slate-500 leading-relaxed">
                    {feature.description}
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
