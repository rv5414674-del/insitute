import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ClassesSection } from './components/ClassesSection';
import { SubjectsSection } from './components/SubjectsSection';
import { BatchFinderAndFee } from './components/BatchFinderAndFee';
import { SyllabusBreakdown } from './components/SyllabusBreakdown';
import { TestSeriesSchedule } from './components/TestSeriesSchedule';
import { WhyChooseUs } from './components/WhyChooseUs';
import { ResultsSection } from './components/ResultsSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { EnquiryFormSection } from './components/EnquiryFormSection';
import { AboutSection } from './components/AboutSection';
import { FaqSection } from './components/FaqSection';
import { ContactAndMap } from './components/ContactAndMap';
import { Footer } from './components/Footer';
import { MobileStickyBar } from './components/MobileStickyBar';
import { AdmissionEnquiryModal } from './components/AdmissionEnquiryModal';

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalPrefillClass, setModalPrefillClass] = useState<string | undefined>(undefined);
  const [modalPrefillBatch, setModalPrefillBatch] = useState<string | undefined>(undefined);

  const handleOpenModal = (prefillClass?: string, prefillBatch?: string) => {
    setModalPrefillClass(prefillClass);
    setModalPrefillBatch(prefillBatch);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col antialiased">
      {/* Sticky Header */}
      <Navbar onOpenEnquiryModal={handleOpenModal} />

      {/* Main Content */}
      <main className="flex-grow">
        {/* Hero Banner */}
        <Hero onOpenEnquiryModal={() => handleOpenModal()} />

        {/* Classes 9-12 Section */}
        <ClassesSection onOpenEnquiryModal={handleOpenModal} />

        {/* Interactive Fee & Batch Finder */}
        <BatchFinderAndFee onOpenEnquiryModal={handleOpenModal} />

        {/* Board Syllabus Specialization */}
        <SyllabusBreakdown />

        {/* Subjects Offered */}
        <SubjectsSection />

        {/* Weekly Testing & Pre-Board Schedule */}
        <TestSeriesSchedule onOpenEnquiryModal={() => handleOpenModal()} />

        {/* Why Choose Us */}
        <WhyChooseUs />

        {/* Verified Results */}
        <ResultsSection />

        {/* Testimonials */}
        <TestimonialsSection />

        {/* About Section */}
        <AboutSection />

        {/* On-Page Admission Enquiry Form */}
        <EnquiryFormSection
          initialClass={modalPrefillClass}
          initialBatch={modalPrefillBatch}
        />

        {/* FAQs */}
        <FaqSection />

        {/* Contact & Google Maps */}
        <ContactAndMap />
      </main>

      {/* Footer */}
      <Footer />

      {/* Mobile Sticky Bar (Call | WhatsApp | Enquire) */}
      <MobileStickyBar onOpenEnquiryModal={() => handleOpenModal()} />

      {/* Admission Enquiry Modal */}
      <AdmissionEnquiryModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        prefillClass={modalPrefillClass}
        prefillBatch={modalPrefillBatch}
      />
    </div>
  );
}
