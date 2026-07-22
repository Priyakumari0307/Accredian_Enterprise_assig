"use client";

import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

export default function Testimonials() {
  const reviews = [
    {
      id: 1,
      quote: "We would like to thank Accredian for the wonderful support and the beautiful journey of learning. The modules on AI integration were exceptionally designed and pushed our operations team's throughput by 30%.",
      author: "Aditi Sharma",
      role: "VP of Operations",
      company: "InnovateTech Solutions",
      avatar: "AS",
      color: "bg-blue-500",
    },
    {
      id: 2,
      quote: "Accredian's commitment to excellence is unmatched. They consistently go the extra mile. Our development teams transitioned to modern RAG setups within weeks after their specialized workshop.",
      author: "Rajesh Verma",
      role: "Director of Engineering",
      company: "Nexus Enterprises",
      avatar: "RV",
      color: "bg-indigo-500",
    },
    {
      id: 3,
      quote: "The customized CFO analytics bootcamp delivered by Accredian was highly actionable. It helped our accounting team automate complex pipeline forecasting, saving hours of manual Excel processing.",
      author: "Vikram Malhotra",
      role: "Head of Corporate Finance",
      company: "Apex Global Group",
      avatar: "VM",
      color: "bg-emerald-500",
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  const handleNext = () => {
    setActiveIndex((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
  };

  // Autoplay
  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const activeReview = reviews[activeIndex];

  return (
    <section id="testimonials" className="bg-slate-50 py-16 sm:py-24 border-t border-slate-100 scroll-mt-12">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="rounded-full bg-brand-50 px-3.5 py-1 text-xs font-semibold text-brand-600 border border-brand-100 uppercase tracking-wider">
            Reviews & Feedback
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Success Stories
          </h2>
        </div>

        {/* Carousel Frame */}
        <div className="relative mt-12 overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 sm:p-12 shadow-sm">
          {/* Decorative Quote Icon */}
          <div className="absolute top-6 left-6 text-slate-100">
            <Quote className="h-20 w-20 rotate-180 opacity-50 shrink-0" />
          </div>

          <div className="relative z-10 flex flex-col justify-between h-full min-h-[180px]">
            {/* Quote Text */}
            <p className="text-lg sm:text-xl font-medium text-slate-700 italic leading-relaxed">
              "{activeReview.quote}"
            </p>

            {/* Author Profile Details */}
            <div className="mt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-center gap-3">
                {/* Avatar */}
                <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white shadow-sm ${activeReview.color}`}>
                  {activeReview.avatar}
                </div>
                <div>
                  <h4 className="text-base font-bold text-slate-900 leading-tight">
                    {activeReview.author}
                  </h4>
                  <p className="text-xs text-slate-500">
                    {activeReview.role} • <span className="font-semibold text-brand-500">{activeReview.company}</span>
                  </p>
                </div>
              </div>

              {/* Slider Arrow Controls */}
              <div className="flex items-center gap-2 self-end sm:self-center">
                <button
                  onClick={handlePrev}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 hover:bg-slate-50 text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
                  aria-label="Previous slide"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  onClick={handleNext}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 hover:bg-slate-50 text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
                  aria-label="Next slide"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Carousel Slide Indicators (Dots) */}
        <div className="mt-6 flex justify-center gap-2">
          {reviews.map((_, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  isActive ? "w-8 bg-brand-500" : "w-2 bg-slate-300 hover:bg-slate-400"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              ></button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
