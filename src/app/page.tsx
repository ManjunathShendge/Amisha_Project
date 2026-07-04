"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/sections/Hero";
import SocialProof from "@/components/sections/SocialProof";
import WhyChoose from "@/components/sections/WhyChoose";
import Process from "@/components/sections/Process";
import Subjects from "@/components/sections/Subjects";
import Comparison from "@/components/sections/Comparison";
import StudentJourney from "@/components/sections/StudentJourney";
import DashboardPreview from "@/components/sections/DashboardPreview";
import Testimonials from "@/components/sections/Testimonials";
import FAQ from "@/components/sections/FAQ";
import FinalCTA from "@/components/sections/FinalCTA";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/Footer";
import BookDemoModal from "@/components/BookDemoModal";
import WhatsAppButton from "@/components/WhatsAppButton";
import StickyMobileCTA from "@/components/StickyMobileCTA";

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false);

  const openModal = () => setModalOpen(true);
  const closeModal = () => setModalOpen(false);

  return (
    <main className="min-h-screen pb-20 lg:pb-0">
      <Navbar onBookDemo={openModal} />
      <Hero onBookDemo={openModal} />
      <SocialProof />
      <WhyChoose />
      <Process />
      <Subjects />
      <Comparison />
      <StudentJourney />
      <DashboardPreview />
      <Testimonials />
      <FAQ />
      <FinalCTA onBookDemo={openModal} />
      <Contact />
      <Footer />
      <BookDemoModal isOpen={modalOpen} onClose={closeModal} />
      <WhatsAppButton />
      <StickyMobileCTA onBookDemo={openModal} />
    </main>
  );
}
