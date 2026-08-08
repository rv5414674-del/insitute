import React from 'react';
import { VERIFIED_RESULTS } from '../data/instituteData';
import { Award, ShieldCheck, CheckCircle2 } from 'lucide-react';

export const ResultsSection: React.FC = () => {
  return (
    <section id="results" className="py-12 sm:py-16 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center space-x-1.5 bg-blue-100 text-blue-900 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-2">
            <Award className="w-3.5 h-3.5" />
            <span>Academic Performance</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
            Verified Board Achievements
          </h2>
          <p className="mt-2 text-slate-600 text-sm sm:text-base">
            Honest, verified Board results from our Kanpur classroom students. We do not manufacture fake toppers or claim offline/online rankers without proof.
          </p>
        </div>

        {/* Results Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          {VERIFIED_RESULTS.map((res) => (
            <div
              key={res.id}
              className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs relative overflow-hidden flex flex-col justify-between"
            >
              <div className="absolute top-0 right-0 w-16 h-16 bg-blue-900/5 rounded-bl-full pointer-events-none" />
              
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-bold text-blue-900 bg-blue-100 px-2.5 py-0.5 rounded-full">
                    {res.board} ({res.year})
                  </span>
                  <span className="text-[11px] font-semibold text-slate-500">
                    {res.classLevel}
                  </span>
                </div>

                <div className="my-3">
                  <p className="text-3xl font-extrabold text-blue-950 tracking-tight">
                    {res.score}
                  </p>
                  <p className="text-base font-bold text-slate-900 mt-1">
                    {res.studentName}
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100">
                <p className="text-xs text-slate-500 line-clamp-1 font-medium">
                  {res.school}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Verification Note Box */}
        <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-3 text-left">
            <div className="p-2.5 bg-emerald-100 rounded-xl text-emerald-800 shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">100% Genuine Result Policy</h3>
              <p className="text-xs text-slate-600">
                Original Board marksheets and verified student registration records are displayed transparently at our Kakadeo Center notice board.
              </p>
            </div>
          </div>
          <div className="shrink-0 text-xs text-slate-500 font-bold bg-slate-100 px-3 py-1.5 rounded-lg">
            Updated for 2024–2025 Session
          </div>
        </div>

      </div>
    </section>
  );
};
