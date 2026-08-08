import React, { useState } from 'react';
import { INSTITUTE_INFO } from '../data/instituteData';
import { MapPin, Phone, MessageSquare, Mail, Clock, ExternalLink, Navigation, Copy, Check } from 'lucide-react';

export const ContactAndMap: React.FC = () => {
  const [copied, setCopied] = useState<string | null>(null);

  const whatsappMessage = encodeURIComponent(
    'Hello Apex Academy, I want to visit the Kakadeo Kanpur center or ask a question.'
  );

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopied(label);
    setTimeout(() => setCopied(null), 2500);
  };

  return (
    <section id="contact" className="py-12 sm:py-16 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center space-x-1.5 bg-blue-100 text-blue-900 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-2">
            <MapPin className="w-3.5 h-3.5" />
            <span>Institute Center & Location</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
            Contact & Visit Us in Kanpur
          </h2>
          <p className="mt-2 text-slate-600 text-sm sm:text-base">
            Located in Kakadeo — Kanpur&apos;s premier educational coaching hub.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Contact Cards */}
          <div className="lg:col-span-5 space-y-4 flex flex-col justify-between">
            
            {/* Address Box */}
            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 relative">
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-3.5">
                  <div className="p-2.5 bg-blue-900 text-white rounded-xl shrink-0 mt-0.5">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">Institute Address</h3>
                    <p className="text-xs text-slate-700 mt-1 leading-relaxed font-medium">
                      {INSTITUTE_INFO.address}
                    </p>
                    <p className="text-[11px] text-slate-500 mt-1">
                      Landmark: {INSTITUTE_INFO.landmark}
                    </p>
                    <div className="flex items-center space-x-3 mt-3">
                      <a
                        href={INSTITUTE_INFO.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center space-x-1 text-xs font-bold text-blue-900 hover:underline"
                      >
                        <Navigation className="w-3.5 h-3.5" />
                        <span>Directions on Maps</span>
                      </a>

                      <button
                        onClick={() => handleCopy(INSTITUTE_INFO.address, 'address')}
                        className="inline-flex items-center space-x-1 text-xs font-semibold text-slate-600 hover:text-slate-900 bg-white border border-slate-200 px-2 py-0.5 rounded cursor-pointer"
                      >
                        {copied === 'address' ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-600" />
                            <span className="text-emerald-700 font-bold">Copied!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Phone & WhatsApp Box */}
            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href={`tel:${INSTITUTE_INFO.rawPhone}`}
                className="flex items-center space-x-3 bg-white p-3.5 rounded-xl border border-slate-200 hover:border-blue-900 transition-colors"
              >
                <div className="p-2 bg-blue-100 text-blue-900 rounded-lg">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <span className="block text-[10px] font-bold text-slate-400 uppercase">Call Directly</span>
                  <span className="text-xs font-extrabold text-slate-900">{INSTITUTE_INFO.phone}</span>
                </div>
              </a>

              <a
                href={`https://wa.me/${INSTITUTE_INFO.whatsappNumber}?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-3 bg-white p-3.5 rounded-xl border border-slate-200 hover:border-emerald-600 transition-colors"
              >
                <div className="p-2 bg-emerald-100 text-emerald-800 rounded-lg">
                  <MessageSquare className="w-4 h-4" />
                </div>
                <div>
                  <span className="block text-[10px] font-bold text-slate-400 uppercase">WhatsApp Chat</span>
                  <span className="text-xs font-extrabold text-emerald-700">Chat Now</span>
                </div>
              </a>
            </div>

            {/* Email & Timings */}
            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-3">
              <div className="flex items-center space-x-3 text-xs text-slate-700">
                <Mail className="w-4 h-4 text-blue-900 shrink-0" />
                <span>
                  <strong className="text-slate-900">Email:</strong> {INSTITUTE_INFO.email}
                </span>
              </div>

              <div className="flex items-center space-x-3 text-xs text-slate-700">
                <Clock className="w-4 h-4 text-blue-900 shrink-0" />
                <span>
                  <strong className="text-slate-900">Hours:</strong> {INSTITUTE_INFO.openingHours}
                </span>
              </div>
            </div>

          </div>

          {/* Interactive Google Map Box */}
          <div className="lg:col-span-7 bg-slate-100 rounded-2xl border border-slate-200 overflow-hidden min-h-[320px] relative shadow-inner">
            <iframe
              title="Apex Academy Kanpur Location Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3571.2188289458925!2d80.30154817523171!3d26.4764028769116!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399c38356972f0ed%3A0x8683e9f422b40efc!2sKakadeo%2C%20Kanpur%2C%20Uttar%20Pradesh%20208025!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '340px' }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full min-h-[340px] rounded-2xl"
            />
            
            <div className="absolute bottom-3 right-3 bg-white/95 backdrop-blur-xs px-3 py-1.5 rounded-lg border border-slate-200 shadow-md text-xs font-bold text-slate-900 flex items-center space-x-1">
              <span>Kakadeo Educational Hub</span>
              <ExternalLink className="w-3.5 h-3.5 text-blue-900" />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
