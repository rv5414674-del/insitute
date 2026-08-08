import React, { useState } from 'react';
import { BookOpen, Check, Layers, Sparkles } from 'lucide-react';

export const SyllabusBreakdown: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'CBSE' | 'ICSE' | 'UP Board'>('CBSE');

  const boardData = {
    CBSE: {
      tag: 'NCERT Step-by-Step Mastery',
      highlights: [
        '100% NCERT line-by-line coverage for Class 9, 10, 11 & 12',
        'Competency-based questions, Assertion-Reasoning & Case Study practice',
        'Strict adherence to official CBSE latest marking schemes',
        'CBSE Class 10 & 12 Past 10 Years Question Bank with solutions'
      ],
      subjectDetails: [
        { subject: 'Class 10 Science & Maths', topics: 'Real Numbers, Quadratic Equations, Electricity, Magnetic Effects, Light Reflection, Carbon Compounds' },
        { subject: 'Class 12 Physics', topics: 'Electrostatics, Magnetism, Optics, Semiconductors, Modern Physics' },
        { subject: 'Class 12 Chemistry', topics: 'Organic Reactions Mechanism, Electrochemistry, Coordination Compounds' },
        { subject: 'Class 12 Maths', topics: 'Calculus (Integration & Derivatives), Vectors, 3D Geometry, Probability' }
      ]
    },
    ICSE: {
      tag: 'In-Depth Analytical Approach',
      highlights: [
        'Detailed theoretical explanations required by CISCE Council',
        'Heavy emphasis on numerical problems in Physics & Chemistry',
        'Special focus on ICSE Class 10 Selina/Concise textbook exercises',
        'Structured essay-writing and precise diagrammatic practice'
      ],
      subjectDetails: [
        { subject: 'Class 9 & 10 Physics', topics: 'Force, Work Energy Power, Refraction of Light, Sound, Current Electricity' },
        { subject: 'Class 9 & 10 Chemistry', topics: 'Periodic Table, Chemical Bonding, Mole Concept, Acids Bases & Analytical Chemistry' },
        { subject: 'Class 9 & 10 Maths', topics: 'GST, Banking, Commercial Mathematics, Coordinate Geometry, Trigonometry' }
      ]
    },
    'UP Board': {
      tag: 'Hindi & English Bilingual Excellence',
      highlights: [
        'Complete bilingual (Hindi + English) explanation for quick grasp',
        'Focus on UP Board long-answer derivations and numerical problems',
        'NCERT pattern alignment modified for UP Board exam pattern',
        'Previous year board topper sheet analysis and presentation tips'
      ],
      subjectDetails: [
        { subject: 'Class 10 Vigyan & Ganit', topics: 'रसायन विज्ञान, भौतिक विज्ञान, त्रिकोणमिति, द्विघात समीकरण' },
        { subject: 'Class 12 Bhautik Vigyan', topics: 'वैद्युत स्थैतिकी, धारा विद्युत्, प्रकाशिकी (Optics), परमाणु तथा नाभिक' },
        { subject: 'Class 12 Rasayan Vigyan', topics: 'विलयन, वैद्युतरसायन, कार्बनिक यौगिक (Organic Reactions)' }
      ]
    }
  };

  const current = boardData[activeTab];

  return (
    <section id="syllabus-focus" className="py-12 sm:py-16 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center space-x-1.5 bg-blue-100 text-blue-900 text-xs font-extrabold px-3 py-1 rounded-full uppercase tracking-wider mb-2">
            <BookOpen className="w-3.5 h-3.5 text-blue-700" />
            <span>Board Syllabus Specialization</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Tailored Preparation for CBSE, ICSE & UP Board
          </h2>
          <p className="mt-2 text-slate-600 text-sm sm:text-base">
            Every board has unique question patterns. Apex Academy provides board-specific test series, printed notes, and numerical practice drills.
          </p>
        </div>

        {/* Board Tabs */}
        <div className="flex justify-center mb-8">
          <div className="bg-white p-1.5 rounded-2xl shadow-sm border border-slate-200 inline-flex gap-1 sm:gap-2">
            {(['CBSE', 'ICSE', 'UP Board'] as const).map((board) => (
              <button
                key={board}
                onClick={() => setActiveTab(board)}
                className={`py-2.5 px-4 sm:px-6 rounded-xl text-xs sm:text-sm font-extrabold transition-all cursor-pointer ${
                  activeTab === board
                    ? 'bg-blue-900 text-white shadow-md'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                {board} Board
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content Box */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-lg max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Left Column: Highlights */}
          <div className="space-y-4">
            <div className="inline-flex items-center space-x-2 text-xs font-bold text-blue-700 bg-blue-50 px-3 py-1 rounded-full">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{current.tag}</span>
            </div>
            <h3 className="text-xl font-bold text-slate-900">
              Why Kanpur Students Excel in {activeTab} at Apex
            </h3>
            
            <ul className="space-y-3 pt-2">
              {current.highlights.map((point, idx) => (
                <li key={idx} className="flex items-start space-x-3 text-xs sm:text-sm text-slate-700">
                  <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0 mt-0.5 font-bold">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column: Key Syllabus Focus Topics */}
          <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200">
            <div className="flex items-center space-x-2 text-slate-900 font-bold text-sm mb-4">
              <Layers className="w-4 h-4 text-blue-900" />
              <span>Sample Core Syllabus Topics Covered</span>
            </div>

            <div className="space-y-3">
              {current.subjectDetails.map((item, index) => (
                <div key={index} className="bg-white p-3 rounded-xl border border-slate-200 text-xs">
                  <span className="font-extrabold text-blue-900 block">{item.subject}</span>
                  <span className="text-slate-600 mt-1 block leading-relaxed">{item.topics}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
