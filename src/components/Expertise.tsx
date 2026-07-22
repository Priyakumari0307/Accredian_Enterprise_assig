"use client";

import { useState } from "react";
import {
  FolderCode,
  Brain,
  TrendingUp,
  BarChart,
  Settings2,
  Share2,
  DollarSign,
  CheckCircle2,
  BookOpen,
  ArrowUpRight,
} from "lucide-react";

export default function Expertise() {
  const domains = [
    {
      id: "product",
      name: "Product & Innovation",
      icon: FolderCode,
      tagline: "Drive user-centric product transformations.",
      skills: ["Product Roadmap", "UI/UX Strategy", "Agile Product", "Market Research"],
      syllabus: [
        "Product Discovery & Validation",
        "Design Thinking Workshops",
        "Product Analytics & Growth Loops",
        "Launching and Scaling Digital Products",
      ],
      color: "bg-blue-50 text-blue-600 border-blue-100",
    },
    {
      id: "genai",
      name: "Gen-AI Mastery",
      icon: Brain,
      tagline: "Supercharge workflows with Generative AI.",
      skills: ["Prompt Engineering", "LLM Integration", "RAG Systems", "AI Ethics"],
      syllabus: [
        "Generative AI Fundamentals",
        "Automating Tasks with ChatGPT/Claude",
        "Developing AI Agents for Operations",
        "Securing Enterprise LLMs",
      ],
      color: "bg-purple-50 text-purple-600 border-purple-100",
    },
    {
      id: "leadership",
      name: "Leadership Elevation",
      icon: TrendingUp,
      tagline: "Cultivate change-makers and strategic thinkers.",
      skills: ["Change Management", "Strategic Execution", "Negotiation", "Crisis Mgmt"],
      syllabus: [
        "Executive Leadership Principles",
        "Strategic Transformation Models",
        "High-Performance Team Leadership",
        "Leading in Volatile Markets (VUCA)",
      ],
      color: "bg-indigo-50 text-indigo-600 border-indigo-100",
    },
    {
      id: "data",
      name: "Tech & Data Insights",
      icon: BarChart,
      tagline: "Build a modern, data-informed workspace.",
      skills: ["Data Engineering", "Cloud Computing", "SQL & Python", "Data Visualization"],
      syllabus: [
        "Data-Driven Decisions for Managers",
        "Python for Business Analytics",
        "Cloud Migration Frameworks (AWS/Azure)",
        "Enterprise Data Governance",
      ],
      color: "bg-emerald-50 text-emerald-600 border-emerald-100",
    },
    {
      id: "ops",
      name: "Operations Excellence",
      icon: Settings2,
      tagline: "Optimize operations for peak efficiency.",
      skills: ["Lean Six Sigma", "Supply Chain Optimization", "Agile Ops", "QA Systems"],
      syllabus: [
        "Process Mapping & Bottleneck Analysis",
        "Strategic Supply Chain Frameworks",
        "Project Management Methodologies",
        "Continuous Improvement Culture",
      ],
      color: "bg-amber-50 text-amber-600 border-amber-100",
    },
    {
      id: "digital",
      name: "Digital Enterprise",
      icon: Share2,
      tagline: "Transform traditional models to digital ones.",
      skills: ["Digital Marketing", "E-commerce Strategy", "SEO & Content", "Omnichannel"],
      syllabus: [
        "Modern Digital Business Models",
        "Growth Marketing Strategies",
        "Omnichannel Customer Experience",
        "Legacy to Cloud Migration Strategy",
      ],
      color: "bg-rose-50 text-rose-600 border-rose-100",
    },
    {
      id: "fintech",
      name: "Fintech Innovation",
      icon: DollarSign,
      tagline: "Deconstruct the future of global finance.",
      skills: ["Blockchain Systems", "CFO Analytics", "Digital Banking", "DeFi Models"],
      syllabus: [
        "Fintech Landscape & Disruptions",
        "Corporate Financial Strategy",
        "Risk Assessment & Compliance",
        "Applying Distributed Ledgers",
      ],
      color: "bg-cyan-50 text-cyan-600 border-cyan-100",
    },
  ];

  const [activeTab, setActiveTab] = useState("product");
  const selectedDomain = domains.find((d) => d.id === activeTab) || domains[0];

  return (
    <section id="domains" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="rounded-full bg-brand-50 px-3.5 py-1 text-xs font-semibold text-brand-600 border border-brand-100 uppercase tracking-wider">
            Domain Expertise
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Specialized Corporate Academies
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-slate-500">
            We deliver targeted upskilling academies tailored to modern enterprise roles, ensuring your teams remain competitive.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Tabs Menu */}
          <div className="lg:col-span-4 flex flex-row lg:flex-col overflow-x-auto lg:overflow-x-visible pb-4 lg:pb-0 gap-2 border-b lg:border-b-0 lg:border-r border-slate-100 pr-0 lg:pr-6 whitespace-nowrap lg:whitespace-normal">
            {domains.map((domain) => {
              const TabIcon = domain.icon;
              const isActive = domain.id === activeTab;
              return (
                <button
                  key={domain.id}
                  onClick={() => setActiveTab(domain.id)}
                  className={`flex items-center gap-3 w-full text-left rounded-xl px-4 py-3.5 text-sm font-semibold transition-all duration-200 cursor-pointer ${
                    isActive
                      ? "bg-brand-500 text-white shadow-md shadow-brand-500/10 translate-x-1"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  }`}
                >
                  <TabIcon className={`h-5 w-5 shrink-0 ${isActive ? "text-white" : "text-slate-400"}`} />
                  <span>{domain.name}</span>
                </button>
              );
            })}
          </div>

          {/* Active Tab Panel */}
          <div className="lg:col-span-8 flex flex-col justify-between rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8 animate-in fade-in duration-300">
            <div>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h3 className="text-2xl font-bold text-slate-900">
                    {selectedDomain.name} Academy
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">{selectedDomain.tagline}</p>
                </div>
                <div className={`self-start inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold border ${selectedDomain.color}`}>
                  Live Cohorts Available
                </div>
              </div>

              {/* Core Syllabus / Curriculum */}
              <div className="mt-8">
                <h4 className="flex items-center gap-2 text-sm font-bold text-slate-800 uppercase tracking-wider">
                  <BookOpen className="h-4 w-4 text-brand-500" />
                  Key Program Modules
                </h4>
                <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {selectedDomain.syllabus.map((item, index) => (
                    <li key={index} className="flex items-start gap-2.5 text-sm text-slate-600">
                      <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Focus Skills */}
              <div className="mt-8 border-t border-slate-200 pt-6">
                <h4 className="text-sm font-bold text-slate-800 uppercase tracking-wider">
                  Key Skills Developed
                </h4>
                <div className="mt-4 flex flex-wrap gap-2">
                  {selectedDomain.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full bg-white px-3 py-1.5 text-xs font-medium text-slate-600 border border-slate-200 shadow-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="mt-8 border-t border-slate-200 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-xs text-slate-400">
                All modules include customized practical case studies and post-session code labs.
              </p>
              <a
                href="#howItWorks"
                className="flex items-center gap-1 text-sm font-bold text-brand-500 hover:text-brand-600 group"
              >
                Learn about delivery process
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
