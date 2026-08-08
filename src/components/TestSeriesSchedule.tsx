import React from 'react';
import { Calendar, FileCheck2, Award, Users, ArrowRight } from 'lucide-react';

interface TestSeriesScheduleProps {
  onOpenEnquiryModal: () => void;
}

export const TestSeriesSchedule: React.FC<TestSeriesScheduleProps> = ({ onOpenEnquiryModal }) => {
  const testPhases = [
    {
      phase: 'Phase 1: Weekly Unit Tests',
      timeframe: 'April – August',
      desc: '30-minute Sunday tests after every finished chapter. Focuses on base formula derivation and basic NCERT exercise mastery.',
      icon: Calendar,
      tag: 'Every Sunday'
    },
    {
      phase: 'Phase 2: Half-Yearly Revision Mocks',
      timeframe: 'September – October',
      desc: '2 full-length 80-mark mock exams strictly adhering to school half-yearly exam pattern & time limits.',
      icon: FileCheck2,
      tag: 'Half-Yearly Special'
    },
    {
      phase: 'Phase 3: Board Pre-Board Series',
      timeframe: 'November – January',
      desc: '3 rounds of Full Syllabus Pre-Board Mocks for Class 10 & 12. Corrected papers given back with point-by-point marking feedback.',
      icon: Award,
      tag: '3 Full Board Mocks'
    },
    {
      phase: 'Phase 4: Parent-Teacher Discussion',
      timeframe: 'Monthly',
      desc: 'Detailed physical Report Cards shared with parents at Kakadeo center. Attendance & marks sent via SMS / WhatsApp.',
      icon: Users,
      tag: 'Parent Updates'
    }
  ];

  return (
    <section id="test-series" className="py-12 sm:py-16 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center space-x-1.5 bg-amber-100 text-amber-900 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-2">
            <FileCheck2 className="w-3.5 h-3.5 text-amber-700" />
            <span>Regular Testing & Progress Tracking</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Structured Testing System for Board Exam Success
          </h2>
          <p className="mt-2 text-slate-600 text-sm sm:text-base">
            We don&apos;t just complete the syllabus — we conduct weekly assessments to build speed, accuracy, and confidence for Class 9, 10, 11 & 12 Board exams.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testPhases.map((item, index) => {
            const Icon = item.icon;
            return (
              <div 
                key={index}
                className="bg-slate-50 rounded-2xl p-6 border border-slate-200 hover:border-blue-800 transition-all shadow-sm hover:shadow-md flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-blue-900 text-amber-400 flex items-center justify-center font-bold">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-extrabold uppercase bg-blue-100 text-blue-900 px-2.5 py-1 rounded-full">
                      {item.tag}
                    </span>
                  </div>

                  <span className="text-xs font-extrabold text-blue-800 uppercase tracking-wider block mb-1">
                    {item.timeframe}
                  </span>
                  <h3 className="text-base font-bold text-slate-900 mb-2">
                    {item.phase}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-4 pt-4 border-t border-slate-200 text-xs font-semibold text-slate-500">
                  ✓ Verified Evaluation
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA banner inside section */}
        <div className="mt-10 bg-gradient-to-r from-blue-950 to-slate-900 rounded-2xl p-6 text-white text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
          <div>
            <h4 className="text-lg font-bold text-amber-400">
              Want to see sample Board Mock Question Papers?
            </h4>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              Visit our Kakadeo center in Kanpur to collect sample test papers and attend a 2-day trial batch.
            </p>
          </div>
          <button
            onClick={onOpenEnquiryModal}
            className="shrink-0 bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold text-xs sm:text-sm py-3 px-6 rounded-xl transition-all shadow-md cursor-pointer flex items-center space-x-2"
          >
            <span>Get Sample Test Paper</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};
