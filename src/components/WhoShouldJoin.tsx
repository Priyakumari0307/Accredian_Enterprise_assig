"use client";

import { Code2, Monitor, GraduationCap, Briefcase } from "lucide-react";

export default function WhoShouldJoin() {
  const groups = [
    {
      id: 1,
      title: "Tech Professionals",
      benefits: [
        "Master cutting-edge tech (Gen-AI, RAG, advanced analytics).",
        "Formulate optimized architectures & production workflows.",
        "Take on roles in product engineering & system management.",
      ],
      icon: Code2,
      color: "bg-blue-500",
      lightColor: "bg-blue-50 border-blue-100 text-blue-700",
    },
    {
      id: 2,
      title: "Non-Tech Professionals",
      benefits: [
        "Learn digital integration models & process automation.",
        "Collaborate seamlessly with developers and technical leads.",
        "Leverage no-code AI tools to accelerate daily operations.",
      ],
      icon: Monitor,
      color: "bg-indigo-500",
      lightColor: "bg-indigo-50 border-indigo-100 text-indigo-700",
    },
    {
      id: 3,
      title: "Emerging Professionals",
      benefits: [
        "Quickly master high-impact skills (Python, data analysis).",
        "Close the gap between collegiate theory and enterprise need.",
        "Establish a solid path for rapid career growth & promotions.",
      ],
      icon: GraduationCap,
      color: "bg-emerald-500",
      lightColor: "bg-emerald-50 border-emerald-100 text-emerald-700",
    },
    {
      id: 4,
      title: "Senior Professionals",
      benefits: [
        "Design strategic solutions for corporate change management.",
        "Empower team performance with modernized execution models.",
        "Evaluate upskilling returns and technology ROI accurately.",
      ],
      icon: Briefcase,
      color: "bg-amber-500",
      lightColor: "bg-amber-50 border-amber-100 text-amber-700",
    },
  ];

  return (
    <section className="bg-slate-50 py-16 sm:py-24 border-b border-slate-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="rounded-full bg-brand-50 px-3.5 py-1 text-xs font-semibold text-brand-600 border border-brand-100 uppercase tracking-wider">
            Audience Segments
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Who Benefit From Our Programs?
          </h2>
          <p className="mt-4 text-base text-slate-600 sm:text-lg">
            Our multi-tier learning paths are tailored to fit learners of all backgrounds and operational experience levels.
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-7xl sm:mt-20">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {groups.map((group) => {
              const GroupIcon = group.icon;
              return (
                <div
                  key={group.id}
                  className="flex flex-col h-full rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-md"
                >
                  <div className="flex items-center gap-3">
                    <div className={`flex h-10 w-10 items-center justify-center rounded-xl text-white ${group.color}`}>
                      <GroupIcon className="h-5.5 w-5.5" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900">{group.title}</h3>
                  </div>

                  <hr className="my-4 border-slate-100" />

                  <ul className="flex-1 space-y-3.5">
                    {group.benefits.map((benefit, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-slate-600 leading-relaxed">
                        <span className="h-1.5 w-1.5 rounded-full bg-slate-400 mt-2 shrink-0"></span>
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>

                  <div className={`mt-6 rounded-2xl px-4 py-2.5 text-center text-xs font-semibold border ${group.lightColor}`}>
                    Customized Syllabus Included
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
