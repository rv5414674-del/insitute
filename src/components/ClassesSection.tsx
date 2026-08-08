import React from 'react';
import { CLASSES_DATA } from '../data/instituteData';
import { CheckCircle2, ArrowRight, BookMarked } from 'lucide-react';

interface ClassesSectionProps {
  onOpenEnquiryModal: (prefillClass?: string) => void;
}

export const ClassesSection: React.FC<ClassesSectionProps> = ({ onOpenEnquiryModal }) => {
  return (
    <section id="classes" className="py-12 sm:py-16 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center space-x-1.5 bg-blue-100 text-blue-900 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-2">
            <BookMarked className="w-3.5 h-3.5" />
            <span>Targeted Academic Programs</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
            Coaching Programs for Classes 9 to 12
          </h2>
          <p className="mt-2 text-slate-600 text-sm sm:text-base">
            Focused curriculum aligned with CBSE, ICSE / ISC and UP Board syllabi to build concepts and deliver high board scores.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {CLASSES_DATA.map((cls) => (
            <div
              key={cls.id}
              className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs hover:shadow-md hover:border-blue-300 transition-all duration-200 flex flex-col justify-between"
            >
              <div>
                {/* Header Badge */}
                <div className="flex justify-between items-start mb-3">
                  <span className="bg-blue-900 text-white font-extrabold text-lg px-3 py-1 rounded-xl shadow-xs">
                    {cls.className}
                  </span>
                  <div className="flex flex-wrap gap-1 justify-end">
                    {cls.boards.map((b) => (
                      <span key={b} className="bg-slate-100 text-slate-700 text-[10px] font-bold px-1.5 py-0.5 rounded">
                        {b}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Tagline & Description */}
                <h3 className="text-base font-bold text-slate-900 mb-1">
                  {cls.tagline}
                </h3>
                <p className="text-xs text-slate-600 mb-4 leading-relaxed">
                  {cls.description}
                </p>

                {/* Key Focus Points */}
                <div className="border-t border-slate-100 pt-4 mb-5">
                  <p className="text-xs font-bold text-slate-800 uppercase tracking-wide mb-2.5">Key Highlights:</p>
                  <ul className="space-y-2">
                    {cls.keyFocus.map((point, idx) => (
                      <li key={idx} className="flex items-start text-xs text-slate-700">
                        <CheckCircle2 className="w-3.5 h-3.5 text-blue-800 mr-2 shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={() => onOpenEnquiryModal(cls.className)}
                className="w-full mt-2 inline-flex items-center justify-center space-x-2 bg-slate-900 hover:bg-blue-900 text-white font-bold text-xs py-2.5 px-4 rounded-xl transition-colors cursor-pointer"
              >
                <span>Enquire for {cls.className}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
