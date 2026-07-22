"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

export default function Faqs() {
  const categories = [
    { id: "course", label: "About the Course" },
    { id: "delivery", label: "About the Delivery" },
    { id: "misc", label: "Miscellaneous" },
  ];

  const faqData = {
    course: [
      {
        q: "What types of corporate training programs does Accredian offer?",
        a: "Accredian provides industry-specific, customizable training programs tailored to meet your organization's unique needs, covering domains like leadership, tech, data, and fintech.",
      },
      {
        q: "What domain specializations are available?",
        a: "We offer expertise in various domains, including Leadership Development, Tech & Data, Fintech, Digital Business, Product Innovation, Operations Management, and Generative AI.",
      },
    ],
    delivery: [
      {
        q: "Can the courses be customized for specific industries or teams?",
        a: "Absolutely! Our programs are fully customizable, including content, format, timing, and industry-specific focus, to align with your organization’s goals.",
      },
      {
        q: "Who are the instructors for these programs?",
        a: "Our courses are delivered by industry leaders, experienced mentors, and domain experts with real-world insights.",
      },
      {
        q: "What formats are the programs delivered in?",
        a: "Programs can be delivered in various formats, including online, offline, hybrid, and on-demand, based on your team's preferences and requirements.",
      },
    ],
    misc: [
      {
        q: "What is the ideal team size for corporate training?",
        a: "Our programs are flexible and can cater to teams of any size, from small groups to large organizational cohorts.",
      },
      {
        q: "How do we get started with Accredian?",
        a: "Get started by contacting us or requesting a quote on our website. Our team will guide you through the process—from skill gap analysis to a custom program.",
      },
    ],
  };

  const [activeCategory, setActiveCategory] = useState<"course" | "delivery" | "misc">("course");
  const [openIndex, setOpenIndex] = useState<number | null>(0); // Default open first question

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const activeFaqs = faqData[activeCategory];

  return (
    <section id="faqs" className="bg-white py-16 sm:py-24 scroll-mt-12">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="rounded-full bg-brand-50 px-3.5 py-1 text-xs font-semibold text-brand-600 border border-brand-100 uppercase tracking-wider">
            FAQ Helpdesk
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-sm text-slate-500">
            Have questions about modules, options, delivery, or custom cohorts? Check our answers below.
          </p>
        </div>

        {/* Categories Tab Bar */}
        <div className="mt-12 flex justify-center border-b border-slate-200">
          <div className="flex gap-2 -mb-px">
            {categories.map((cat) => {
              const isActive = cat.id === activeCategory;
              return (
                <button
                  key={cat.id}
                  onClick={() => {
                    setActiveCategory(cat.id as any);
                    setOpenIndex(0); // Reset accordion to first item
                  }}
                  className={`border-b-2 px-4 py-3.5 text-sm font-semibold transition-all duration-200 cursor-pointer ${
                    isActive
                      ? "border-brand-500 text-brand-500 font-bold"
                      : "border-transparent text-slate-500 hover:text-slate-900 hover:border-slate-300"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Accordions */}
        <div className="mt-8 space-y-4">
          {activeFaqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="overflow-hidden rounded-2xl border border-slate-200 transition-all duration-300"
              >
                <button
                  onClick={() => handleToggle(index)}
                  className="flex w-full items-center justify-between bg-slate-50 px-6 py-5 text-left font-semibold text-slate-800 hover:bg-slate-100/70 focus:outline-none cursor-pointer"
                >
                  <span className="flex items-center gap-2.5">
                    <HelpCircle className="h-5 w-5 text-brand-500 shrink-0" />
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 text-slate-400 transition-transform duration-300 shrink-0 ${
                      isOpen ? "rotate-180 text-brand-500" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="border-t border-slate-200 bg-white px-6 py-5 text-sm leading-relaxed text-slate-600 animate-in slide-in-from-top-1 duration-200">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
