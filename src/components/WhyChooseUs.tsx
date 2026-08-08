import React from 'react';
import { WHY_CHOOSE_US } from '../data/instituteData';
import { UserCheck, HeartHandshake, ClipboardCheck, HelpCircle, FileText, BarChart2, Award } from 'lucide-react';

export const WhyChooseUs: React.FC = () => {
  const getIcon = (iconName: string) => {
    const props = { className: "w-6 h-6 text-blue-900" };
    switch (iconName) {
      case 'UserCheck': return <UserCheck {...props} />;
      case 'HeartHandshake': return <HeartHandshake {...props} />;
      case 'ClipboardCheck': return <ClipboardCheck {...props} />;
      case 'HelpCircle': return <HelpCircle {...props} />;
      case 'FileText': return <FileText {...props} />;
      case 'BarChart2': return <BarChart2 {...props} />;
      default: return <Award {...props} />;
    }
  };

  return (
    <section id="why-us" className="py-12 sm:py-16 bg-slate-900 text-white relative overflow-hidden">
      {/* Background radial accent */}
      <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-1.5 bg-blue-800/80 border border-blue-700/60 text-blue-200 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-2">
            <Award className="w-3.5 h-3.5 text-amber-400" />
            <span>Academic Integrity & Trust</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
            Why Parents & Students Choose Apex Academy
          </h2>
          <p className="mt-2 text-slate-300 text-sm sm:text-base">
            6 proven pillars that make us Kanpur's most reliable board preparation institute.
          </p>
        </div>

        {/* 6 Grid items */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_CHOOSE_US.map((item, index) => (
            <div
              key={index}
              className="bg-slate-800/90 border border-slate-700/80 rounded-2xl p-6 hover:border-blue-500/50 transition-all duration-200 flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center mb-4">
                  {getIcon(item.icon)}
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                <p className="text-sm text-slate-300 leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
