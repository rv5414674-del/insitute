import React, { useState } from 'react';
import { ClassLevel } from '../types';
import { Clock, CheckCircle2, Calculator, Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';

interface BatchFinderAndFeeProps {
  onOpenEnquiryModal: (prefillClass?: string, prefillBatch?: string) => void;
}

export const BatchFinderAndFee: React.FC<BatchFinderAndFeeProps> = ({ onOpenEnquiryModal }) => {
  const [selectedClass, setSelectedClass] = useState<ClassLevel>('Class 10');
  const [selectedBoard, setSelectedBoard] = useState<'CBSE' | 'ICSE' | 'UP Board'>('CBSE');
  const [selectedStream, setSelectedStream] = useState<'Science' | 'Commerce' | 'General'>('Science');

  const getFeeEstimateData = () => {
    switch (selectedClass) {
      case 'Class 9':
        return {
          subjects: 'Maths, Science, English & Hindi',
          daysPerWeek: '5 to 6 Days / Week',
          timing: '3:00 PM – 4:30 PM (Evening)',
          feeMonthly: '₹1,500 – ₹1,800',
          feeQuarterly: '₹4,200',
          testFrequency: 'Weekly Sunday Tests',
          batchSize: 'Max 25 Students'
        };
      case 'Class 10':
        return {
          subjects: 'Maths, Physics, Chemistry, Bio, English & SST',
          daysPerWeek: '6 Days / Week',
          timing: '4:00 PM – 6:00 PM (Evening)',
          feeMonthly: '₹1,800 – ₹2,200',
          feeQuarterly: '₹5,000',
          testFrequency: 'Weekly Tests + 3 Pre-Board Mocks',
          batchSize: 'Max 25 Students'
        };
      case 'Class 11':
        if (selectedStream === 'Commerce') {
          return {
            subjects: 'Accountancy, Economics & Business Studies',
            daysPerWeek: '5 Days / Week',
            timing: '5:00 PM – 6:30 PM (Evening)',
            feeMonthly: '₹2,000 – ₹2,500',
            feeQuarterly: '₹5,800',
            testFrequency: 'Chapter Unit Tests + Term Mocks',
            batchSize: 'Max 20 Students'
          };
        }
        return {
          subjects: 'Physics, Chemistry, Mathematics / Biology',
          daysPerWeek: '6 Days / Week',
          timing: '4:30 PM – 6:30 PM (Evening)',
          feeMonthly: '₹2,500 – ₹3,000',
          feeQuarterly: '₹7,000',
          testFrequency: 'Weekly Numerical Tests + PYQ Series',
          batchSize: 'Max 25 Students'
        };
      case 'Class 12':
        if (selectedStream === 'Commerce') {
          return {
            subjects: 'Accountancy, Economics & Business Studies',
            daysPerWeek: '5 Days / Week',
            timing: '5:00 PM – 6:30 PM (Evening)',
            feeMonthly: '₹2,200 – ₹2,600',
            feeQuarterly: '₹6,200',
            testFrequency: 'Weekly Tests + Board Pattern Papers',
            batchSize: 'Max 20 Students'
          };
        }
        return {
          subjects: 'Physics, Chemistry, Mathematics / Biology',
          daysPerWeek: '6 Days / Week',
          timing: '7:30 AM – 9:30 AM or 5:30 PM – 7:30 PM',
          feeMonthly: '₹2,800 – ₹3,200',
          feeQuarterly: '₹7,800',
          testFrequency: 'Weekly Derivation Drills + Full Board Mocks',
          batchSize: 'Max 25 Students'
        };
    }
  };

  const data = getFeeEstimateData();

  return (
    <section id="fee-calculator" className="py-12 sm:py-16 bg-slate-900 text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center space-x-1.5 bg-blue-800/80 border border-blue-700/60 text-blue-200 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-2">
            <Calculator className="w-3.5 h-3.5 text-amber-400" />
            <span>Interactive Fee & Batch Finder</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
            Find Your Class Batch & Transparent Fee Guidance
          </h2>
          <p className="mt-2 text-slate-300 text-sm sm:text-base">
            Select your class, board, and stream to view batch timings, subjects covered, and fee options in Kakadeo, Kanpur.
          </p>
        </div>

        <div className="bg-slate-800/90 border border-slate-700/80 rounded-3xl p-6 sm:p-8 shadow-2xl max-w-4xl mx-auto">
          
          {/* Controls */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8 border-b border-slate-700 pb-6">
            
            {/* Class Selector */}
            <div>
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                1. Select Class
              </label>
              <div className="grid grid-cols-2 gap-2">
                {(['Class 9', 'Class 10', 'Class 11', 'Class 12'] as ClassLevel[]).map((cls) => (
                  <button
                    key={cls}
                    onClick={() => setSelectedClass(cls)}
                    className={`py-2 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      selectedClass === cls
                        ? 'bg-amber-500 text-slate-950 font-extrabold shadow-md'
                        : 'bg-slate-700/80 text-slate-300 hover:bg-slate-700'
                    }`}
                  >
                    {cls}
                  </button>
                ))}
              </div>
            </div>

            {/* Board Selector */}
            <div>
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                2. Select Board
              </label>
              <div className="grid grid-cols-3 gap-1.5">
                {(['CBSE', 'ICSE', 'UP Board'] as const).map((b) => (
                  <button
                    key={b}
                    onClick={() => setSelectedBoard(b)}
                    className={`py-2 px-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      selectedBoard === b
                        ? 'bg-blue-600 text-white font-extrabold shadow-md'
                        : 'bg-slate-700/80 text-slate-300 hover:bg-slate-700'
                    }`}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>

            {/* Stream Selector (Class 11 & 12 only) */}
            <div>
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                3. Stream / Focus
              </label>
              {selectedClass === 'Class 11' || selectedClass === 'Class 12' ? (
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setSelectedStream('Science')}
                    className={`py-2 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      selectedStream === 'Science'
                        ? 'bg-emerald-500 text-slate-950 font-extrabold'
                        : 'bg-slate-700/80 text-slate-300 hover:bg-slate-700'
                    }`}
                  >
                    Science (PCM/PCB)
                  </button>
                  <button
                    onClick={() => setSelectedStream('Commerce')}
                    className={`py-2 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      selectedStream === 'Commerce'
                        ? 'bg-emerald-500 text-slate-950 font-extrabold'
                        : 'bg-slate-700/80 text-slate-300 hover:bg-slate-700'
                    }`}
                  >
                    Commerce
                  </button>
                </div>
              ) : (
                <div className="bg-slate-700/50 p-2.5 rounded-xl text-xs text-slate-300 font-semibold flex items-center justify-center">
                  All Core School Subjects Included
                </div>
              )}
            </div>

          </div>

          {/* Results Display Box */}
          <div className="bg-slate-900/90 rounded-2xl p-6 border border-slate-700 space-y-6">
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
              <div>
                <span className="text-amber-400 font-extrabold text-xs uppercase tracking-wider">
                  Recommended Program Summary
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-white mt-0.5">
                  {selectedClass} ({selectedBoard}) - {selectedClass === 'Class 11' || selectedClass === 'Class 12' ? selectedStream : 'Core Foundation'}
                </h3>
              </div>
              
              <div className="bg-blue-950 border border-blue-800 px-4 py-2 rounded-xl text-right">
                <span className="text-[10px] text-blue-300 uppercase font-bold block">Estimated Monthly Fee</span>
                <span className="text-xl font-extrabold text-amber-400">{data.feeMonthly}</span>
              </div>
            </div>

            {/* Key Features List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-slate-300">
              
              <div className="flex items-start space-x-3 bg-slate-800/60 p-3 rounded-xl border border-slate-700/60">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-white block">Subjects Covered:</span>
                  <span>{data.subjects}</span>
                </div>
              </div>

              <div className="flex items-start space-x-3 bg-slate-800/60 p-3 rounded-xl border border-slate-700/60">
                <Clock className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-white block">Batch Timings:</span>
                  <span>{data.timing} ({data.daysPerWeek})</span>
                </div>
              </div>

              <div className="flex items-start space-x-3 bg-slate-800/60 p-3 rounded-xl border border-slate-700/60">
                <Sparkles className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-white block">Test Schedule:</span>
                  <span>{data.testFrequency}</span>
                </div>
              </div>

              <div className="flex items-start space-x-3 bg-slate-800/60 p-3 rounded-xl border border-slate-700/60">
                <ShieldCheck className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-white block">Batch Size Limit:</span>
                  <span>{data.batchSize} (Ensures 1-on-1 personal attention)</span>
                </div>
              </div>

            </div>

            {/* Trial Offer & CTA */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-xs text-slate-400 italic">
                🎁 Includes <strong>2 FREE Trial Classes</strong> before fee payment. No compulsion.
              </p>

              <button
                onClick={() => onOpenEnquiryModal(selectedClass, `${selectedClass} - ${selectedBoard} (${data.timing})`)}
                className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold text-sm py-3 px-6 rounded-xl transition-all shadow-lg shadow-amber-500/20 active:scale-95 cursor-pointer"
              >
                <span>Book 2 Trial Classes for {selectedClass}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
