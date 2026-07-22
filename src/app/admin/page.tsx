"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Search,
  Filter,
  Users,
  Briefcase,
  Monitor,
  MapPin,
  RefreshCw,
  Trash2,
  Download,
} from "lucide-react";
import { EnquirySubmission } from "@/types";

export default function AdminDashboard() {
  const [submissions, setSubmissions] = useState<EnquirySubmission[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDomain, setSelectedDomain] = useState("");
  const [selectedDelivery, setSelectedDelivery] = useState("");

  const fetchSubmissions = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/enquiry");
      const json = await res.json();
      if (json.success) {
        setSubmissions(json.data);
      }
    } catch (error) {
      console.error("Failed to load leads data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSubmissions();
  }, []);

  // Filter logic
  const filteredSubmissions = submissions.filter((sub) => {
    const matchesSearch =
      sub.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sub.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sub.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sub.location.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesDomain = selectedDomain ? sub.domain === selectedDomain : true;
    const matchesDelivery = selectedDelivery ? sub.deliveryMode === selectedDelivery : true;

    return matchesSearch && matchesDomain && matchesDelivery;
  });

  // Calculate statistics
  const totalLeads = filteredSubmissions.length;
  
  // Aggregate candidate counts based on options: 
  // "1-5 Candidates" -> 3, "6-15 Candidates" -> 10, "16-50 Candidates" -> 33, "50+ Candidates" -> 75
  const totalCandidatesEst = filteredSubmissions.reduce((acc, curr) => {
    const text = String(curr.candidates || "");
    if (text.includes("1-5")) return acc + 3;
    if (text.includes("6-15")) return acc + 10;
    if (text.includes("16-50")) return acc + 33;
    if (text.includes("50+")) return acc + 75;
    return acc + 1;
  }, 0);

  const onlineCount = filteredSubmissions.filter((s) => s.deliveryMode === "Online").length;
  const offlineCount = filteredSubmissions.filter((s) => s.deliveryMode === "Offline").length;

  const exportCSV = () => {
    if (filteredSubmissions.length === 0) return;
    const headers = ["ID", "Name", "Email", "Phone", "Company", "Location", "Domain", "Candidates Range", "Delivery Mode", "Created At"];
    const rows = filteredSubmissions.map(sub => [
      sub.id,
      sub.name,
      sub.email,
      sub.phone,
      sub.companyName,
      sub.location,
      sub.domain,
      sub.candidates,
      sub.deliveryMode,
      sub.createdAt
    ]);

    const csvContent = [headers.join(","), ...rows.map(e => e.map(val => `"${String(val).replace(/"/g, '""')}"`).join(","))].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `accredian_enquiries_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Header Block */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-200 pb-6 mb-8">
          <div>
            <div className="flex items-center gap-2">
              <Link
                href="/"
                className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-brand-500 transition-colors"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Back to Landing
              </Link>
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 mt-2">
              Enquiry Submissions Dashboard
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Review and export client-side leads captured via the "Enquire Now" forms.
            </p>
          </div>

          <div className="flex gap-2">
            <button
              onClick={exportCSV}
              disabled={filteredSubmissions.length === 0}
              className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition-all hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              <Download className="h-4 w-4" />
              Export CSV
            </button>
            <button
              onClick={fetchSubmissions}
              className="flex items-center gap-1.5 rounded-xl bg-brand-500 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-brand-600 cursor-pointer"
            >
              <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
              Refresh Leads
            </button>
          </div>
        </div>

        {/* Statistic Cards Row */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-8">
          {/* Card 1 */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Total Leads</span>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 border border-blue-100">
                <Briefcase className="h-5 w-5" />
              </div>
            </div>
            <span className="mt-4 block text-3xl font-extrabold text-slate-900">{totalLeads}</span>
            <span className="text-xs text-slate-400 mt-1 block">Active captured submissions</span>
          </div>

          {/* Card 2 */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Est. Candidates</span>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 border border-indigo-100">
                <Users className="h-5 w-5" />
              </div>
            </div>
            <span className="mt-4 block text-3xl font-extrabold text-slate-900">{totalCandidatesEst}</span>
            <span className="text-xs text-slate-400 mt-1 block">Syllabus engagement target</span>
          </div>

          {/* Card 3 */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Online/Hybrid Preferred</span>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-100">
                <Monitor className="h-5 w-5" />
              </div>
            </div>
            <span className="mt-4 block text-3xl font-extrabold text-slate-900">{onlineCount}</span>
            <span className="text-xs text-slate-400 mt-1 block">Flexible learning modality selection</span>
          </div>

          {/* Card 4 */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-500 uppercase tracking-wider">On-site bootcamps</span>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600 border border-amber-100">
                <MapPin className="h-5 w-5" />
              </div>
            </div>
            <span className="mt-4 block text-3xl font-extrabold text-slate-900">{offlineCount}</span>
            <span className="text-xs text-slate-400 mt-1 block">In-person corporate requests</span>
          </div>
        </div>

        {/* Filters and Controls Block */}
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm mb-6 flex flex-col lg:flex-row gap-4 items-center justify-between">
          {/* Search bar */}
          <div className="relative w-full lg:max-w-md">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
              <Search className="h-4.5 w-4.5" />
            </span>
            <input
              type="text"
              placeholder="Search by name, email, company, or location..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="block w-full rounded-xl border border-slate-300 pl-9.5 pr-4 py-2 text-sm focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 bg-slate-50"
            />
          </div>

          {/* Select Academy Domain & Delivery Dropdowns */}
          <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
            {/* Domain filter */}
            <div className="relative flex-1 sm:w-60">
              <select
                value={selectedDomain}
                onChange={(e) => setSelectedDomain(e.target.value)}
                className="block w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-none focus:border-brand-500"
              >
                <option value="">All Domains</option>
                <option value="Product & Innovation Hub">Product & Innovation Hub</option>
                <option value="Gen-AI Mastery">Gen-AI Mastery</option>
                <option value="Leadership Elevation">Leadership Elevation</option>
                <option value="Tech & Data Insights">Tech & Data Insights</option>
                <option value="Operations Excellence">Operations Excellence</option>
                <option value="Digital Enterprise">Digital Enterprise</option>
                <option value="Fintech Innovation Lab">Fintech Innovation Lab</option>
              </select>
            </div>

            {/* Delivery mode filter */}
            <div className="relative flex-1 sm:w-44">
              <select
                value={selectedDelivery}
                onChange={(e) => setSelectedDelivery(e.target.value)}
                className="block w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-none focus:border-brand-500"
              >
                <option value="">All Delivery Modes</option>
                <option value="Online">Online / Hybrid</option>
                <option value="Offline">Offline Bootcamp</option>
              </select>
            </div>
          </div>
        </div>

        {/* Lead Table View */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="overflow-x-auto">
            {loading ? (
              <div className="flex flex-col items-center justify-center py-20 gap-3">
                <RefreshCw className="h-8 w-8 text-brand-500 animate-spin" />
                <p className="text-sm font-semibold text-slate-500">Loading enquiries data...</p>
              </div>
            ) : filteredSubmissions.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 text-center px-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                  <Filter className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-base font-bold text-slate-900">No matching submissions found</h3>
                <p className="mt-2 text-sm text-slate-500 max-w-sm">
                  {submissions.length === 0
                    ? "Enquiries are empty. Navigate to the landing page and click 'Enquire Now' to submit a test enquiry!"
                    : "No enquiries matches the selected filters. Reset your search details."}
                </p>
                {submissions.length === 0 && (
                  <Link
                    href="/"
                    className="mt-4 inline-flex items-center justify-center rounded-xl bg-brand-500 px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-600 transition-colors shadow"
                  >
                    Go to Landing Page
                  </Link>
                )}
              </div>
            ) : (
              <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
                <thead className="bg-slate-50 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  <tr>
                    <th scope="col" className="px-6 py-4">Client Details</th>
                    <th scope="col" className="px-6 py-4">Company & Location</th>
                    <th scope="col" className="px-6 py-4">Specialization Hub</th>
                    <th scope="col" className="px-6 py-4 text-center">Modality</th>
                    <th scope="col" className="px-6 py-4 text-center">Candidates</th>
                    <th scope="col" className="px-6 py-4 text-right">Submitted At</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  {filteredSubmissions.map((sub) => (
                    <tr key={sub.id} className="hover:bg-slate-50/70 transition-colors">
                      {/* Name & Contact */}
                      <td className="px-6 py-4.5">
                        <div className="font-semibold text-slate-900">{sub.name}</div>
                        <div className="text-xs text-slate-500 mt-0.5">{sub.email}</div>
                        <div className="text-[11px] font-mono text-slate-400 mt-0.5">{sub.phone}</div>
                      </td>

                      {/* Company Info */}
                      <td className="px-6 py-4.5 text-slate-700">
                        <div className="font-medium text-slate-900">{sub.companyName}</div>
                        <div className="flex items-center gap-1 text-xs text-slate-400 mt-0.5">
                          <MapPin className="h-3 w-3 shrink-0" />
                          {sub.location}
                        </div>
                      </td>

                      {/* Domain specialization */}
                      <td className="px-6 py-4.5">
                        <span className="inline-flex rounded-full bg-brand-50 px-2.5 py-1 text-xs font-semibold text-brand-600 border border-brand-100">
                          {sub.domain}
                        </span>
                      </td>

                      {/* Delivery preference */}
                      <td className="px-6 py-4.5 text-center">
                        <span
                          className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                            sub.deliveryMode === "Online"
                              ? "bg-emerald-50 text-emerald-700 border border-emerald-100"
                              : "bg-amber-50 text-amber-700 border border-amber-100"
                          }`}
                        >
                          {sub.deliveryMode === "Online" ? "Online/Hybrid" : "Offline"}
                        </span>
                      </td>

                      {/* Candidates count */}
                      <td className="px-6 py-4.5 text-center font-semibold text-slate-900">
                        {sub.candidates}
                      </td>

                      {/* Submission timestamp */}
                      <td className="px-6 py-4.5 text-right font-medium text-slate-500 text-xs">
                        {new Date(sub.createdAt).toLocaleDateString(undefined, {
                          month: "short",
                          day: "numeric",
                        })}
                        <div className="text-[10px] text-slate-400 mt-0.5">
                          {new Date(sub.createdAt).toLocaleTimeString(undefined, {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
