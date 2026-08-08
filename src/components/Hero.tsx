import React from 'react';
import { MessageSquare, CheckCircle2, ShieldCheck, MapPin, ArrowRight, BookOpen, Users, ClipboardList, HeartHandshake } from 'lucide-react';
import { INSTITUTE_INFO } from '../data/instituteData';

interface HeroProps {
  onOpenEnquiryModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenEnquiryModal }) => {
  const whatsappMessage = encodeURIComponent(
    'Hello Apex Academy Kanpur! I want to enquire about Class 9-12 Board Coaching.'
  );

  return (
    <section id="home" className="relative bg-gradient-to-b from-slate-900 via-blue-950 to-slate-900 text-white pt-8 pb-12 sm:pt-12 sm:pb-20 overflow-hidden">
      {/* Background Decorative Pattern */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Local Tag */}
        <div className="inline-flex items-center space-x-2 bg-blue-900/80 border border-blue-700/60 text-blue-200 text-xs sm:text-sm font-semibold px-3 py-1.5 rounded-full mb-6 shadow-sm">
          <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
          <span>Kakadeo, Kanpur • CBSE, ICSE & UP Board Preparation</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Hero Main Copy */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            <div className="space-y-3">
              <p className="text-amber-400 font-bold text-sm tracking-wide uppercase">
                {INSTITUTE_INFO.name}
              </p>
              
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.15]">
                Better Concepts.<br />
                <span className="text-blue-400">Better Preparation.</span><br />
                Better Results.
              </h1>
            </div>

            <p className="text-slate-300 text-base sm:text-lg max-w-2xl font-normal leading-relaxed">
              {INSTITUTE_INFO.shortDescription}
            </p>

            {/* Strict Notice Badge - NO COMPETITIVE EXAM CONFUSION */}
            <div className="flex items-center space-x-2 text-xs text-slate-300 bg-slate-800/80 border border-slate-700/80 p-2.5 rounded-xl max-w-lg">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>
                <strong>Dedicated Board Institute:</strong> We specialize strictly in Classes 9, 10, 11 & 12 school & board exams.
              </span>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              <button
                onClick={onOpenEnquiryModal}
                className="inline-flex items-center justify-center space-x-2 bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold text-base px-6 py-3.5 rounded-xl shadow-lg shadow-amber-500/20 transition-all duration-200 active:scale-95 cursor-pointer"
              >
                <span>Enquire Now</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={`https://wa.me/${INSTITUTE_INFO.whatsappNumber}?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center space-x-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-base px-6 py-3.5 rounded-xl shadow-lg shadow-emerald-600/20 transition-all duration-200 active:scale-95"
              >
                <MessageSquare className="w-5 h-5" />
                <span>WhatsApp Us</span>
              </a>
            </div>

            {/* Quick Phone Call Link */}
            <p className="text-xs text-slate-400 pt-1">
              Prefer calling? Talk directly to admissions at{' '}
              <a href={`tel:${INSTITUTE_INFO.rawPhone}`} className="text-blue-300 hover:underline font-bold">
                {INSTITUTE_INFO.phone}
              </a>
            </p>

          </div>

          {/* Hero Visual Image */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none rounded-2xl overflow-hidden border-2 border-slate-700/60 shadow-2xl shadow-blue-950/50 group">
              <img
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1000&q=80"
                alt="Students studying attentively at Apex Academy Kanpur classroom"
                className="w-full h-64 sm:h-80 lg:h-96 object-cover object-center transform group-hover:scale-105 transition-transform duration-500"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex items-end p-5">
                <div className="text-white">
                  <p className="text-xs text-amber-300 font-bold uppercase tracking-wider">Kakadeo Center, Kanpur</p>
                  <p className="text-sm font-semibold text-slate-200">Interactive classroom coaching & personal attention for every student.</p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* 4 Highlights Bar */}
        <div className="mt-12 sm:mt-16 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          
          <div className="bg-slate-800/80 backdrop-blur-xs border border-slate-700/60 rounded-xl p-4 flex items-start space-x-3">
            <div className="p-2.5 rounded-lg bg-blue-900/80 text-blue-300 shrink-0">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-white font-bold text-sm sm:text-base">Classes 9–12</h3>
              <p className="text-slate-300 text-xs mt-0.5">Focused board syllabus for CBSE, ICSE & UP Board</p>
            </div>
          </div>

          <div className="bg-slate-800/80 backdrop-blur-xs border border-slate-700/60 rounded-xl p-4 flex items-start space-x-3">
            <div className="p-2.5 rounded-lg bg-blue-900/80 text-blue-300 shrink-0">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-white font-bold text-sm sm:text-base">Experienced Faculty</h3>
              <p className="text-slate-300 text-xs mt-0.5">10–15+ years subject expertise in Kanpur</p>
            </div>
          </div>

          <div className="bg-slate-800/80 backdrop-blur-xs border border-slate-700/60 rounded-xl p-4 flex items-start space-x-3">
            <div className="p-2.5 rounded-lg bg-blue-900/80 text-blue-300 shrink-0">
              <ClipboardList className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-white font-bold text-sm sm:text-base">Regular Tests</h3>
              <p className="text-slate-300 text-xs mt-0.5">Weekly chapter tests & board mock series</p>
            </div>
          </div>

          <div className="bg-slate-800/80 backdrop-blur-xs border border-slate-700/60 rounded-xl p-4 flex items-start space-x-3">
            <div className="p-2.5 rounded-lg bg-blue-900/80 text-blue-300 shrink-0">
              <HeartHandshake className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-white font-bold text-sm sm:text-base">Personal Attention</h3>
              <p className="text-slate-300 text-xs mt-0.5">Small batch sizes with dedicated doubt slots</p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
