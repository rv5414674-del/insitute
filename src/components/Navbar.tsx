import React, { useState } from 'react';
import { Phone, MessageSquare, Menu, X, GraduationCap, ChevronRight } from 'lucide-react';
import { INSTITUTE_INFO } from '../data/instituteData';

interface NavbarProps {
  onOpenEnquiryModal: (prefillClass?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenEnquiryModal }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Classes 9–12', href: '#classes' },
    { name: 'Fee & Batch Finder', href: '#fee-calculator' },
    { name: 'Board Syllabus', href: '#syllabus-focus' },
    { name: 'Subjects', href: '#subjects' },
    { name: 'Test Series', href: '#test-series' },
    { name: 'Results', href: '#results' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const whatsappMessage = encodeURIComponent(
    'Hello Apex Academy, I want to enquire about Class 9-12 Board Coaching in Kanpur.'
  );

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
      {/* Top Banner (Hidden on smallest mobile screens to save space, visible sm+) */}
      <div className="bg-slate-900 text-slate-200 text-xs py-1.5 px-4 hidden sm:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <span className="flex items-center text-amber-400 font-semibold">
              <GraduationCap className="w-3.5 h-3.5 mr-1" />
              Classes 9–12 ONLY | Board Coaching Center Kakadeo, Kanpur
            </span>
          </div>
          <div className="flex items-center space-x-4">
            <a
              href={`tel:${INSTITUTE_INFO.rawPhone}`}
              className="flex items-center hover:text-white transition-colors"
            >
              <Phone className="w-3 h-3 mr-1 text-blue-400" />
              {INSTITUTE_INFO.phone}
            </a>
            <a
              href={`https://wa.me/${INSTITUTE_INFO.whatsappNumber}?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center text-emerald-400 hover:text-emerald-300 font-medium transition-colors"
            >
              <MessageSquare className="w-3 h-3 mr-1" />
              WhatsApp Us
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-20">
          
          {/* Brand Logo */}
          <a href="#home" className="flex items-center space-x-2 sm:space-x-3">
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-blue-900 text-white flex items-center justify-center font-bold text-xl shadow-md shadow-blue-950/20">
              A
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-extrabold text-lg sm:text-xl text-slate-900 tracking-tight leading-tight">
                  Apex Academy
                </span>
                <span className="bg-blue-100 text-blue-800 text-[10px] font-bold px-1.5 py-0.5 rounded-sm uppercase tracking-wide hidden xs:inline-block">
                  Kanpur
                </span>
              </div>
              <p className="text-[11px] sm:text-xs text-slate-500 font-medium line-clamp-1">
                Class 9–12 Board Specialists (CBSE | ICSE | UP Board)
              </p>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1 lg:space-x-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-xs lg:text-sm font-semibold text-slate-700 hover:text-blue-900 px-2 py-1 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Right Action CTA Button */}
          <div className="hidden md:flex items-center space-x-3">
            <button
              onClick={() => onOpenEnquiryModal()}
              className="bg-blue-900 hover:bg-blue-950 text-white text-xs lg:text-sm font-bold px-4 py-2.5 rounded-xl shadow-sm hover:shadow transition-all duration-200 active:scale-95 cursor-pointer"
            >
              Enquire Now
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex lg:hidden items-center space-x-2">
            <button
              onClick={() => onOpenEnquiryModal()}
              className="bg-blue-900 text-white text-xs font-bold px-3 py-2 rounded-lg cursor-pointer"
            >
              Enquire
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-slate-700 hover:text-slate-900 rounded-lg bg-slate-100 hover:bg-slate-200 transition-colors focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-6 space-y-3 animate-in slide-in-from-top-2 duration-200">
          <div className="grid grid-cols-1 gap-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="flex items-center justify-between text-base font-semibold text-slate-800 hover:text-blue-900 hover:bg-slate-50 px-3 py-2.5 rounded-lg transition-colors"
              >
                <span>{link.name}</span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </a>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-100 grid grid-cols-2 gap-2">
            <a
              href={`tel:${INSTITUTE_INFO.rawPhone}`}
              className="flex items-center justify-center space-x-2 bg-slate-100 hover:bg-slate-200 text-slate-900 text-xs font-bold py-3 rounded-xl transition-colors"
            >
              <Phone className="w-4 h-4 text-blue-800" />
              <span>Call Institute</span>
            </a>
            <a
              href={`https://wa.me/${INSTITUTE_INFO.whatsappNumber}?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center space-x-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold py-3 rounded-xl transition-colors"
            >
              <MessageSquare className="w-4 h-4" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
