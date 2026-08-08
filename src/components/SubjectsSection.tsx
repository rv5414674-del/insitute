import React, { useState } from 'react';
import { SUBJECTS_DATA } from '../data/instituteData';
import { 
  Calculator, 
  FlaskConical, 
  BookOpen, 
  Languages, 
  Globe, 
  Atom, 
  TestTube, 
  Binary, 
  Dna, 
  ReceiptText, 
  TrendingUp, 
  Briefcase,
  Layers
} from 'lucide-react';

export const SubjectsSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'ALL' | 'CLASS_9_10' | 'CLASS_11_12_SCI' | 'CLASS_11_12_COM'>('ALL');

  const filteredSubjects = SUBJECTS_DATA.filter((sub) => {
    if (activeTab === 'CLASS_9_10') return sub.category === 'Class 9-10';
    if (activeTab === 'CLASS_11_12_SCI') return sub.category === 'Class 11-12' && sub.stream === 'Science';
    if (activeTab === 'CLASS_11_12_COM') return sub.category === 'Class 11-12' && sub.stream === 'Commerce';
    return true;
  });

  // Map icon strings to Lucide components
  const getSubjectIcon = (iconName: string) => {
    const props = { className: "w-5 h-5 text-blue-900" };
    switch (iconName) {
      case 'Calculator': return <Calculator {...props} />;
      case 'FlaskConical': return <FlaskConical {...props} />;
      case 'BookOpen': return <BookOpen {...props} />;
      case 'Languages': return <Languages {...props} />;
      case 'Globe': return <Globe {...props} />;
      case 'Atom': return <Atom {...props} />;
      case 'TestTube': return <TestTube {...props} />;
      case 'Binary': return <Binary {...props} />;
      case 'Dna': return <Dna {...props} />;
      case 'ReceiptText': return <ReceiptText {...props} />;
      case 'TrendingUp': return <TrendingUp {...props} />;
      case 'Briefcase': return <Briefcase {...props} />;
      default: return <BookOpen {...props} />;
    }
  };

  return (
    <section id="subjects" className="py-12 sm:py-16 bg-white border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-8">
          <div className="inline-flex items-center space-x-1.5 bg-blue-100 text-blue-900 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-2">
            <Layers className="w-3.5 h-3.5" />
            <span>Subject Offerings</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
            Subjects Taught at Apex Academy
          </h2>
          <p className="mt-2 text-slate-600 text-sm sm:text-base">
            Detailed concept mastery for board syllabus subjects taught by dedicated subject specialists.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
          <button
            onClick={() => setActiveTab('ALL')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
              activeTab === 'ALL'
                ? 'bg-blue-900 text-white shadow-xs'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            All Subjects
          </button>
          <button
            onClick={() => setActiveTab('CLASS_9_10')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
              activeTab === 'CLASS_9_10'
                ? 'bg-blue-900 text-white shadow-xs'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            Class 9–10 Subjects
          </button>
          <button
            onClick={() => setActiveTab('CLASS_11_12_SCI')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
              activeTab === 'CLASS_11_12_SCI'
                ? 'bg-blue-900 text-white shadow-xs'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            Class 11–12 (Science)
          </button>
          <button
            onClick={() => setActiveTab('CLASS_11_12_COM')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
              activeTab === 'CLASS_11_12_COM'
                ? 'bg-blue-900 text-white shadow-xs'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            Class 11–12 (Commerce)
          </button>
        </div>

        {/* Subjects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {filteredSubjects.map((subject) => (
            <div
              key={subject.id}
              className="bg-slate-50 rounded-2xl p-5 border border-slate-200 hover:border-blue-300 transition-all duration-200 flex items-start space-x-4"
            >
              <div className="p-3 bg-white rounded-xl shadow-xs border border-slate-200/80 shrink-0">
                {getSubjectIcon(subject.iconName)}
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <h3 className="text-base font-bold text-slate-900">{subject.name}</h3>
                  <span className="text-[10px] font-bold text-blue-800 bg-blue-100 px-2 py-0.5 rounded-full">
                    {subject.category}
                  </span>
                </div>
                {subject.stream && (
                  <p className="text-[11px] font-semibold text-slate-500 mt-0.5">
                    {subject.stream} Stream
                  </p>
                )}
                <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                  {subject.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
