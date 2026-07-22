"use client";

import { Users, Presentation, UserCheck } from "lucide-react";

export default function Stats() {
  const stats = [
    {
      id: 1,
      value: "10K+",
      label: "Professionals Trained",
      description: "Across multiple corporate sectors",
      icon: Users,
      color: "bg-blue-50 text-blue-600 border-blue-100",
    },
    {
      id: 2,
      value: "200+",
      label: "Sessions Delivered",
      description: "Custom workshops & training bootcamps",
      icon: Presentation,
      color: "bg-indigo-50 text-indigo-600 border-indigo-100",
    },
    {
      id: 3,
      value: "5K+",
      label: "Active Learners",
      description: "In our ongoing upskilling modules",
      icon: UserCheck,
      color: "bg-emerald-50 text-emerald-600 border-emerald-100",
    },
  ];

  return (
    <section id="stats" className="bg-slate-50 py-16 sm:py-20 border-y border-slate-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {stats.map((stat) => {
            const IconComponent = stat.icon;
            return (
              <div
                key={stat.id}
                className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-1"
              >
                <div className="flex items-center gap-4">
                  {/* Icon */}
                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl border ${stat.color}`}>
                    <IconComponent className="h-6 w-6" />
                  </div>

                  {/* Value & Label */}
                  <div>
                    <span className="block text-3xl font-extrabold tracking-tight text-slate-900">
                      {stat.value}
                    </span>
                    <span className="block text-sm font-semibold text-slate-800">
                      {stat.label}
                    </span>
                  </div>
                </div>
                <p className="mt-3 text-xs text-slate-500 leading-relaxed pl-16">
                  {stat.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
