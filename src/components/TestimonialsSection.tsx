import React from 'react';
import { GENUINE_TESTIMONIALS } from '../data/instituteData';
import { Star, MessageCircle, Quote } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  if (!GENUINE_TESTIMONIALS || GENUINE_TESTIMONIALS.length === 0) {
    return null;
  }

  return (
    <section className="py-12 sm:py-16 bg-white border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center space-x-1.5 bg-blue-100 text-blue-900 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-2">
            <MessageCircle className="w-3.5 h-3.5" />
            <span>Parent & Student Feedback</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
            What Parents and Students Say About Us
          </h2>
          <p className="mt-2 text-slate-600 text-sm sm:text-base">
            Authentic experiences shared by students and parents attending Apex Academy in Kakadeo, Kanpur.
          </p>
        </div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {GENUINE_TESTIMONIALS.map((test) => (
            <div
              key={test.id}
              className="bg-slate-50 rounded-2xl p-6 border border-slate-200 relative flex flex-col justify-between"
            >
              <Quote className="w-8 h-8 text-blue-200 absolute top-4 right-4 pointer-events-none" />

              <div>
                {/* Rating */}
                <div className="flex items-center space-x-1 mb-3">
                  {[...Array(test.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                <p className="text-xs sm:text-sm text-slate-700 italic leading-relaxed mb-6 relative z-10">
                  "{test.quote}"
                </p>
              </div>

              <div className="pt-4 border-t border-slate-200/80">
                <p className="text-sm font-bold text-slate-900">{test.name}</p>
                <p className="text-xs text-blue-900 font-semibold mt-0.5">{test.classInfo}</p>
                <span className="text-[10px] text-slate-500 uppercase tracking-wider font-bold">
                  {test.board}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
