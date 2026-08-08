import React, { useState } from 'react';
import { EnquiryFormData, ClassLevel } from '../types';
import { INSTITUTE_INFO } from '../data/instituteData';
import { Send, MessageSquare, CheckCircle2, Phone, AlertCircle } from 'lucide-react';

interface EnquiryFormSectionProps {
  initialClass?: string;
  initialBatch?: string;
}

export const EnquiryFormSection: React.FC<EnquiryFormSectionProps> = ({ initialClass, initialBatch }) => {
  const [formData, setFormData] = useState<EnquiryFormData>({
    studentName: '',
    parentName: '',
    classLevel: (initialClass as ClassLevel) || 'Class 10',
    board: 'CBSE',
    subject: initialBatch || 'All Core Subjects',
    phone: '',
    message: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errorMessage) setErrorMessage('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.studentName.trim()) {
      setErrorMessage('Please enter student name.');
      return;
    }
    if (!formData.phone.trim() || formData.phone.length < 10) {
      setErrorMessage('Please enter a valid 10-digit mobile number.');
      return;
    }

    // Simulate submission success
    setIsSubmitted(true);
  };

  const handleWhatsAppDirect = () => {
    if (!formData.studentName.trim() || !formData.phone.trim()) {
      setErrorMessage('Please enter student name and phone number before sending via WhatsApp.');
      return;
    }

    const text = `*New Admission Enquiry - Apex Academy Kanpur*\n\n` +
      `*Student Name:* ${formData.studentName}\n` +
      `*Parent Name:* ${formData.parentName || 'N/A'}\n` +
      `*Class:* ${formData.classLevel}\n` +
      `*Board:* ${formData.board}\n` +
      `*Subject/Batch:* ${formData.subject}\n` +
      `*Phone:* ${formData.phone}\n` +
      `*Message:* ${formData.message || 'I want to enquire about batch timings & fee structure.'}`;

    const url = `https://wa.me/${INSTITUTE_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  return (
    <section id="enquire" className="py-12 sm:py-16 bg-gradient-to-b from-blue-950 to-slate-900 text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="text-amber-400 font-bold text-xs uppercase tracking-wider bg-blue-900/80 px-3 py-1 rounded-full border border-blue-700/60 inline-block mb-2">
            Admissions Open for 2024–2025
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Admission & Batch Enquiry Form
          </h2>
          <p className="mt-2 text-slate-300 text-xs sm:text-sm">
            Fill out the form below or talk to our admissions office in Kakadeo, Kanpur for batch availability and free trial classes.
          </p>
        </div>

        <div className="bg-white text-slate-900 rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-200">
          
          {isSubmitted ? (
            <div className="text-center py-8 space-y-4">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900">Enquiry Submitted Successfully!</h3>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                Thank you, <strong>{formData.studentName}</strong>. Our counselor from Apex Academy Kanpur will call you back at <strong>{formData.phone}</strong> within 2 hours.
              </p>

              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  onClick={handleWhatsAppDirect}
                  className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm px-6 py-3 rounded-xl transition-colors cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Connect Immediately on WhatsApp</span>
                </button>
                <button
                  onClick={() => {
                    setIsSubmitted(false);
                    setFormData({
                      studentName: '',
                      parentName: '',
                      classLevel: 'Class 10',
                      board: 'CBSE',
                      subject: 'All Core Subjects',
                      phone: '',
                      message: ''
                    });
                  }}
                  className="w-full sm:w-auto text-xs font-bold text-slate-600 hover:text-slate-900 px-4 py-3 cursor-pointer"
                >
                  Submit Another Enquiry
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              
              {errorMessage && (
                <div className="p-3 bg-rose-50 border border-rose-200 text-rose-800 text-xs font-semibold rounded-xl flex items-center space-x-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Student Name */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Student Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="studentName"
                    value={formData.studentName}
                    onChange={handleChange}
                    placeholder="e.g. Rahul Sharma"
                    required
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-900 focus:bg-white transition-all"
                  />
                </div>

                {/* Parent Name */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Parent Name
                  </label>
                  <input
                    type="text"
                    name="parentName"
                    value={formData.parentName}
                    onChange={handleChange}
                    placeholder="e.g. Mr. S.K. Sharma"
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-900 focus:bg-white transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {/* Class */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Class <span className="text-rose-500">*</span>
                  </label>
                  <select
                    name="classLevel"
                    value={formData.classLevel}
                    onChange={handleChange}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-900 focus:bg-white transition-all"
                  >
                    <option value="Class 9">Class 9</option>
                    <option value="Class 10">Class 10</option>
                    <option value="Class 11">Class 11</option>
                    <option value="Class 12">Class 12</option>
                  </select>
                </div>

                {/* Board */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Board <span className="text-rose-500">*</span>
                  </label>
                  <select
                    name="board"
                    value={formData.board}
                    onChange={handleChange}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-900 focus:bg-white transition-all"
                  >
                    <option value="CBSE">CBSE Board</option>
                    <option value="ICSE">ICSE / ISC Board</option>
                    <option value="UP Board">UP Board</option>
                  </select>
                </div>

                {/* Subject / Batch */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Subject / Stream
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="e.g. Science, Maths, PCM, PCB"
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-900 focus:bg-white transition-all"
                  />
                </div>
              </div>

              {/* Phone Number */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Phone Number (Mobile) <span className="text-rose-500">*</span>
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="e.g. 98390 12345"
                  maxLength={10}
                  required
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-900 focus:bg-white transition-all"
                />
              </div>

              {/* Message */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Message / Specific Requirement
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={2}
                  placeholder="e.g. Need details about Class 10 evening batch timings and fee structure."
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-900 focus:bg-white transition-all resize-none"
                />
              </div>

              {/* Action Buttons */}
              <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="submit"
                  className="w-full bg-blue-900 hover:bg-blue-950 text-white font-extrabold text-sm py-3.5 px-6 rounded-xl shadow-md transition-all duration-200 active:scale-98 flex items-center justify-center space-x-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Enquiry</span>
                </button>

                <button
                  type="button"
                  onClick={handleWhatsAppDirect}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm py-3.5 px-6 rounded-xl shadow-md transition-all duration-200 active:scale-98 flex items-center justify-center space-x-2 cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Enquire via WhatsApp</span>
                </button>
              </div>

            </form>
          )}

        </div>

      </div>
    </section>
  );
};
