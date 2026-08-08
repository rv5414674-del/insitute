import React from 'react';
import { ABOUT_INSTITUTE, INSTITUTE_INFO } from '../data/instituteData';
import { BookOpen, Target, Award, HeartHandshake } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-12 sm:py-16 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Text */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="text-blue-900 font-bold text-xs uppercase tracking-wider bg-blue-100 px-3 py-1 rounded-full inline-block mb-2">
                About {INSTITUTE_INFO.name}
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
                Dedicated Board Coaching in Kanpur
              </h2>
            </div>

            <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
              {ABOUT_INSTITUTE.aboutText}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                <div className="flex items-center space-x-2 text-blue-900 font-bold text-sm mb-1">
                  <Target className="w-4 h-4" />
                  <span>Teaching Approach</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {ABOUT_INSTITUTE.teachingApproach}
                </p>
              </div>

              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                <div className="flex items-center space-x-2 text-blue-900 font-bold text-sm mb-1">
                  <HeartHandshake className="w-4 h-4" />
                  <span>Student Support</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {ABOUT_INSTITUTE.studentSupport}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-3 bg-blue-50 border border-blue-200 p-3.5 rounded-xl text-blue-950 text-xs font-semibold">
              <Award className="w-5 h-5 text-blue-800 shrink-0" />
              <span>{ABOUT_INSTITUTE.experience}</span>
            </div>
          </div>

          {/* Right Image */}
          <div className="lg:col-span-5 relative">
            <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=800&q=80"
                alt="Teacher explaining board concepts at Apex Academy Kanpur"
                className="w-full h-72 sm:h-80 object-cover"
                loading="lazy"
              />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
