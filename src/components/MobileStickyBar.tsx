import React from 'react';
import { Phone, MessageSquare, Send } from 'lucide-react';
import { INSTITUTE_INFO } from '../data/instituteData';

interface MobileStickyBarProps {
  onOpenEnquiryModal: () => void;
}

export const MobileStickyBar: React.FC<MobileStickyBarProps> = ({ onOpenEnquiryModal }) => {
  const whatsappMessage = encodeURIComponent(
    'Hello Apex Academy Kanpur, I want to enquire about Class 9-12 Board Coaching.'
  );

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-slate-200 p-2 shadow-lg md:hidden">
      <div className="grid grid-cols-3 gap-2 max-w-md mx-auto">
        
        {/* Call Now */}
        <a
          href={`tel:${INSTITUTE_INFO.rawPhone}`}
          className="flex flex-col items-center justify-center py-2 px-1 bg-slate-100 hover:bg-slate-200 text-slate-900 rounded-xl font-bold text-[11px] active:scale-95 transition-transform"
        >
          <Phone className="w-4 h-4 text-blue-900 mb-0.5" />
          <span>Call Now</span>
        </a>

        {/* WhatsApp Now */}
        <a
          href={`https://wa.me/${INSTITUTE_INFO.whatsappNumber}?text=${whatsappMessage}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center py-2 px-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-[11px] active:scale-95 transition-transform shadow-xs"
        >
          <MessageSquare className="w-4 h-4 mb-0.5" />
          <span>WhatsApp</span>
        </a>

        {/* Enquire Now */}
        <button
          onClick={onOpenEnquiryModal}
          className="flex flex-col items-center justify-center py-2 px-1 bg-blue-900 hover:bg-blue-950 text-white rounded-xl font-bold text-[11px] active:scale-95 transition-transform shadow-xs cursor-pointer"
        >
          <Send className="w-4 h-4 mb-0.5 text-amber-400" />
          <span>Enquire</span>
        </button>

      </div>
    </div>
  );
};
