import React from 'react';
import { INSTITUTE_INFO } from '../data/instituteData';
import { Phone, MessageSquare, MapPin, Mail, GraduationCap } from 'lucide-react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-400 text-xs pt-12 pb-24 md:pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          
          {/* Brand & About */}
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-lg bg-blue-900 text-white flex items-center justify-center font-bold text-base">
                A
              </div>
              <span className="text-white font-extrabold text-lg tracking-tight">
                {INSTITUTE_INFO.name}
              </span>
            </div>
            <p className="text-slate-400 leading-relaxed">
              {INSTITUTE_INFO.shortDescription}
            </p>
            <p className="text-[11px] text-amber-400 font-semibold">
              Specialized coaching ONLY for Classes 9 to 12.
            </p>
          </div>

          {/* Programs */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-3">
              Classes Taught
            </h4>
            <ul className="space-y-2">
              <li><a href="#classes" className="hover:text-white transition-colors">Class 9 School & Concept Foundation</a></li>
              <li><a href="#classes" className="hover:text-white transition-colors">Class 10 Board Exam Mastery (CBSE / ICSE / UP)</a></li>
              <li><a href="#classes" className="hover:text-white transition-colors">Class 11 Science & Commerce Foundation</a></li>
              <li><a href="#classes" className="hover:text-white transition-colors">Class 12 Board Mastery & Mock Series</a></li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-3">
              Quick Navigation
            </h4>
            <ul className="space-y-2">
              <li><a href="#home" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#subjects" className="hover:text-white transition-colors">Subjects Offered</a></li>
              <li><a href="#why-us" className="hover:text-white transition-colors">Why Choose Us</a></li>
              <li><a href="#results" className="hover:text-white transition-colors">Verified Board Results</a></li>
              <li><a href="#faq" className="hover:text-white transition-colors">FAQs</a></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-3">
              Kakadeo Center
            </h4>
            <ul className="space-y-2.5">
              <li className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                <span className="text-slate-300">{INSTITUTE_INFO.address}</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-blue-400 shrink-0" />
                <a href={`tel:${INSTITUTE_INFO.rawPhone}`} className="text-slate-300 hover:text-white font-semibold">
                  {INSTITUTE_INFO.phone}
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <MessageSquare className="w-4 h-4 text-emerald-400 shrink-0" />
                <a
                  href={`https://wa.me/${INSTITUTE_INFO.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-400 hover:underline font-semibold"
                >
                  WhatsApp Us
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Local SEO Footer Tagline */}
        <div className="pt-6 border-t border-slate-900 text-[11px] text-slate-400 leading-relaxed text-center sm:text-left flex flex-col sm:flex-row justify-between items-center gap-2">
          <p>
            © {currentYear} {INSTITUTE_INFO.name}. All rights reserved. Class 9 coaching in Kanpur | Class 10 coaching in Kanpur | Class 11 coaching in Kanpur | Class 12 coaching in Kanpur | Board coaching in Kanpur.
          </p>
          <p className="text-slate-400 shrink-0">
            Kakadeo Educational Hub, Kanpur
          </p>
        </div>

      </div>
    </footer>
  );
};
