"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Partners from "@/components/Partners";
import Edge from "@/components/Edge";
import Expertise from "@/components/Expertise";
import WhoShouldJoin from "@/components/WhoShouldJoin";
import CatFramework from "@/components/CatFramework";
import HowItWorks from "@/components/HowItWorks";
import Faqs from "@/components/Faqs";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";
import EnquiryModal from "@/components/EnquiryModal";

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  return (
    <div className="relative min-h-screen flex flex-col bg-white">
      {/* Sticky Navigation */}
      <Navbar onEnquireClick={handleOpenModal} />

      {/* Hero Section */}
      <main className="flex-1">
        <Hero onEnquireClick={handleOpenModal} />

        {/* Quick Stats Banner */}
        <Stats />

        {/* Trusted Partners / Corporate Clients */}
        <Partners />

        {/* Strategic Training Edge */}
        <Edge />

        {/* Domains Specialization Interactive Tabs */}
        <Expertise />

        {/* Audience Segment Focus Cards */}
        <WhoShouldJoin />

        {/* Pedagogy - CAT Framework */}
        <CatFramework />

        {/* Engagement Process Model */}
        <HowItWorks />

        {/* accordion FAQ */}
        <Faqs />

        {/* Carousel Testimonials */}
        <Testimonials />
      </main>

      {/* Corporate Info Footer */}
      <Footer />

      {/* Lead Capture Modal Form Dialog */}
      <EnquiryModal isOpen={isModalOpen} onClose={handleCloseModal} />
    </div>
  );
}
