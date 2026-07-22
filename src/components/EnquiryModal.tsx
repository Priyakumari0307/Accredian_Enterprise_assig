"use client";

import React, { useState, useEffect } from "react";
import { X, Mail, User, Building, MapPin, CheckCircle2, Loader2, Phone, Users, ShieldAlert } from "lucide-react";
import { EnquiryFormInput } from "@/types";

interface EnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const DOMAIN_OPTIONS = [
  "Product & Innovation Hub",
  "Gen-AI Mastery",
  "Leadership Elevation",
  "Tech & Data Insights",
  "Operations Excellence",
  "Digital Enterprise",
  "Fintech Innovation Lab",
];

const CANDIDATE_RANGE_OPTIONS = [
  "1-5 Candidates",
  "6-15 Candidates",
  "16-50 Candidates",
  "50+ Candidates",
];

const COUNTRY_CODES = [
  { code: "+91", country: "India" },
  { code: "+1", country: "US/Canada" },
  { code: "+44", country: "UK" },
  { code: "+61", country: "Australia" },
  { code: "+65", country: "Singapore" },
];

export default function EnquiryModal({ isOpen, onClose }: EnquiryModalProps) {
  const [formData, setFormData] = useState<EnquiryFormInput>({
    name: "",
    email: "",
    phone: "",
    companyName: "",
    domain: "",
    candidates: "",
    deliveryMode: "Online",
    location: "",
  });

  const [countryCode, setCountryCode] = useState("+91");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Close on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden"; // Prevent background scroll
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) newErrors.name = "Name is required";
    
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    const rawPhone = formData.phone.trim();
    if (!rawPhone) {
      newErrors.phone = "Contact number is required";
    } else if (!/^\d{7,12}$/.test(rawPhone)) {
      newErrors.phone = "Enter a valid phone number (7-12 digits)";
    }

    if (!formData.companyName.trim()) newErrors.companyName = "Company name is required";
    if (!formData.domain) newErrors.domain = "Please select a domain academy";
    if (!formData.candidates) newErrors.candidates = "Please select candidate count";
    if (!formData.location.trim()) newErrors.location = "Office location is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear validation error on change
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    try {
      const payload = {
        ...formData,
        phone: `${countryCode} ${formData.phone.trim()}`,
      };

      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const resData = await response.json();

      if (response.ok && resData.success) {
        setIsSuccess(true);
        setFormData({
          name: "",
          email: "",
          phone: "",
          companyName: "",
          domain: "",
          candidates: "",
          deliveryMode: "Online",
          location: "",
        });
      } else {
        // Handle server-side errors
        if (resData.errors) {
          setErrors(resData.errors);
        } else {
          alert(resData.error || "Submission failed. Please try again.");
        }
      }
    } catch (err) {
      alert("Something went wrong. Please check your network connection.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Dark Backdrop Overlay */}
      <div
        className="absolute inset-0 bg-slate-overlay backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      ></div>

      {/* Modal Content Box */}
      <div className="relative z-10 w-full max-w-xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl transition-all duration-300 transform scale-100 flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50 px-6 py-4.5">
          <div>
            <h3 className="text-lg font-bold text-slate-900">Enterprise Enquiries</h3>
            <p className="text-xs text-slate-500">Accelerate your team’s capability pipeline</p>
          </div>
          <button
            onClick={onClose}
            className="rounded-full p-1.5 text-slate-400 hover:bg-slate-200 hover:text-slate-700 transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Form Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {isSuccess ? (
            /* Success Feedback Layout */
            <div className="flex flex-col items-center justify-center py-10 text-center space-y-5 animate-in fade-in duration-300">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-500 border border-emerald-100 shadow-md">
                <CheckCircle2 className="h-10 w-10 fill-emerald-50" />
              </div>
              <div className="space-y-2">
                <h4 className="text-xl font-bold text-slate-900">Enquiry Submitted Successfully!</h4>
                <p className="text-sm text-slate-500 max-w-sm mx-auto">
                  Thank you for reaching out. An Accredian Learning Strategist will review your requirements and follow up within 2 business hours.
                </p>
              </div>
              <button
                onClick={() => {
                  setIsSuccess(false);
                  onClose();
                }}
                className="mt-4 rounded-xl bg-brand-500 px-6 py-2.5 text-sm font-semibold text-white shadow hover:bg-brand-600 transition-colors cursor-pointer"
              >
                Close Window
              </button>
            </div>
          ) : (
            /* Primary Enquiry Form */
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Full Name */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                  Full Name
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                    <User className="h-4.5 w-4.5" />
                  </span>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter your name"
                    className={`block w-full rounded-xl border pl-10.5 pr-4 py-2.5 text-sm focus:outline-none transition-colors ${
                      errors.name
                        ? "border-rose-400 bg-rose-50/20 focus:border-rose-500 focus:ring-1 focus:ring-rose-500"
                        : "border-slate-300 focus:border-brand-500 focus:ring-1 focus:ring-brand-500"
                    }`}
                  />
                </div>
                {errors.name && (
                  <p className="mt-1 text-xs font-medium text-rose-500 flex items-center gap-1">
                    <ShieldAlert className="h-3.5 w-3.5" /> {errors.name}
                  </p>
                )}
              </div>

              {/* Email Address */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                  Corporate Email
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                    <Mail className="h-4.5 w-4.5" />
                  </span>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="you@company.com"
                    className={`block w-full rounded-xl border pl-10.5 pr-4 py-2.5 text-sm focus:outline-none transition-colors ${
                      errors.email
                        ? "border-rose-400 bg-rose-50/20 focus:border-rose-500 focus:ring-1 focus:ring-rose-500"
                        : "border-slate-300 focus:border-brand-500 focus:ring-1 focus:ring-brand-500"
                    }`}
                  />
                </div>
                {errors.email && (
                  <p className="mt-1 text-xs font-medium text-rose-500 flex items-center gap-1">
                    <ShieldAlert className="h-3.5 w-3.5" /> {errors.email}
                  </p>
                )}
              </div>

              {/* Contact Number */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                  Contact Number
                </label>
                <div className="flex gap-2">
                  <select
                    value={countryCode}
                    onChange={(e) => setCountryCode(e.target.value)}
                    className="block rounded-xl border border-slate-300 bg-slate-50 px-2.5 py-2.5 text-sm font-semibold focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500"
                  >
                    {COUNTRY_CODES.map((item) => (
                      <option key={item.code} value={item.code}>
                        {item.code} ({item.country})
                      </option>
                    ))}
                  </select>
                  <div className="relative flex-1">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                      <Phone className="h-4.5 w-4.5" />
                    </span>
                    <input
                      type="text"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="9876543210"
                      className={`block w-full rounded-xl border pl-10.5 pr-4 py-2.5 text-sm focus:outline-none transition-colors ${
                        errors.phone
                          ? "border-rose-400 bg-rose-50/20 focus:border-rose-500 focus:ring-1 focus:ring-rose-500"
                          : "border-slate-300 focus:border-brand-500 focus:ring-1 focus:ring-brand-500"
                      }`}
                    />
                  </div>
                </div>
                {errors.phone && (
                  <p className="mt-1 text-xs font-medium text-rose-500 flex items-center gap-1">
                    <ShieldAlert className="h-3.5 w-3.5" /> {errors.phone}
                  </p>
                )}
              </div>

              {/* Two columns: Company & Location */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {/* Company Name */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                    Company Name
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                      <Building className="h-4.5 w-4.5" />
                    </span>
                    <input
                      type="text"
                      name="companyName"
                      value={formData.companyName}
                      onChange={handleInputChange}
                      placeholder="Organization Ltd"
                      className={`block w-full rounded-xl border pl-10.5 pr-4 py-2.5 text-sm focus:outline-none transition-colors ${
                        errors.companyName
                          ? "border-rose-400 bg-rose-50/20 focus:border-rose-500 focus:ring-1 focus:ring-rose-500"
                          : "border-slate-300 focus:border-brand-500 focus:ring-1 focus:ring-brand-500"
                      }`}
                    />
                  </div>
                  {errors.companyName && (
                    <p className="mt-1 text-xs font-medium text-rose-500 flex items-center gap-1">
                      <ShieldAlert className="h-3.5 w-3.5" /> {errors.companyName}
                    </p>
                  )}
                </div>

                {/* Office Location */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                    Office Location
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                      <MapPin className="h-4.5 w-4.5" />
                    </span>
                    <input
                      type="text"
                      name="location"
                      value={formData.location}
                      onChange={handleInputChange}
                      placeholder="e.g. Gurugram, India"
                      className={`block w-full rounded-xl border pl-10.5 pr-4 py-2.5 text-sm focus:outline-none transition-colors ${
                        errors.location
                          ? "border-rose-400 bg-rose-50/20 focus:border-rose-500 focus:ring-1 focus:ring-rose-500"
                          : "border-slate-300 focus:border-brand-500 focus:ring-1 focus:ring-brand-500"
                      }`}
                    />
                  </div>
                  {errors.location && (
                    <p className="mt-1 text-xs font-medium text-rose-500 flex items-center gap-1">
                      <ShieldAlert className="h-3.5 w-3.5" /> {errors.location}
                    </p>
                  )}
                </div>
              </div>

              {/* Two columns: Domain Academy & Candidate Range */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {/* Domain Academy */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                    Domain Specialization
                  </label>
                  <select
                    name="domain"
                    value={formData.domain}
                    onChange={handleInputChange}
                    className={`block w-full rounded-xl border bg-white px-3 py-2.5 text-sm focus:outline-none transition-colors ${
                      errors.domain
                        ? "border-rose-400 bg-rose-50/20 focus:border-rose-500 focus:ring-1 focus:ring-rose-500"
                        : "border-slate-300 focus:border-brand-500 focus:ring-1 focus:ring-brand-500"
                    }`}
                  >
                    <option value="">Select Domain</option>
                    {DOMAIN_OPTIONS.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                  {errors.domain && (
                    <p className="mt-1 text-xs font-medium text-rose-500 flex items-center gap-1">
                      <ShieldAlert className="h-3.5 w-3.5" /> {errors.domain}
                    </p>
                  )}
                </div>

                {/* Candidates Range */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                    Approx. Candidates
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                      <Users className="h-4.5 w-4.5" />
                    </span>
                    <select
                      name="candidates"
                      value={formData.candidates}
                      onChange={handleInputChange}
                      className={`block w-full rounded-xl border bg-white pl-10.5 pr-3 py-2.5 text-sm focus:outline-none transition-colors ${
                        errors.candidates
                          ? "border-rose-400 bg-rose-50/20 focus:border-rose-500 focus:ring-1 focus:ring-rose-500"
                          : "border-slate-300 focus:border-brand-500 focus:ring-1 focus:ring-brand-500"
                      }`}
                    >
                      <option value="">Select Range</option>
                      {CANDIDATE_RANGE_OPTIONS.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>
                  {errors.candidates && (
                    <p className="mt-1 text-xs font-medium text-rose-500 flex items-center gap-1">
                      <ShieldAlert className="h-3.5 w-3.5" /> {errors.candidates}
                    </p>
                  )}
                </div>
              </div>

              {/* Mode of Delivery */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                  Delivery Mode Preference
                </label>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2 text-sm font-medium text-slate-700 cursor-pointer">
                    <input
                      type="radio"
                      name="deliveryMode"
                      value="Online"
                      checked={formData.deliveryMode === "Online"}
                      onChange={handleInputChange}
                      className="h-4 w-4 text-brand-500 focus:ring-brand-500 cursor-pointer"
                    />
                    Online / Hybrid Academy
                  </label>
                  <label className="flex items-center gap-2 text-sm font-medium text-slate-700 cursor-pointer">
                    <input
                      type="radio"
                      name="deliveryMode"
                      value="Offline"
                      checked={formData.deliveryMode === "Offline"}
                      onChange={handleInputChange}
                      className="h-4 w-4 text-brand-500 focus:ring-brand-500 cursor-pointer"
                    />
                    In-Person On-site Bootcamps
                  </label>
                </div>
              </div>

              {/* Submit CTA Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-brand-500 py-3 text-sm font-bold text-white shadow-lg transition-all duration-200 hover:bg-brand-600 disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer active:scale-98"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Submitting Enquiry...
                  </>
                ) : (
                  "Send Enquiry & Get Syllabus"
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
