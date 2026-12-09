import React from 'react';
import { Phone, MessageSquare, ShieldAlert } from 'lucide-react';

interface CTASectionProps {
  title?: string;
  description?: string;
}

export const CTASection: React.FC<CTASectionProps> = ({
  title = "Need Ambulance or Freezer Box Services?",
  description = "Contact Venkat Ambulance Service for 24/7 booking assistance in Nellore and across Andhra Pradesh. Our team is ready to assist you immediately."
}) => {
  return (
    <section className="py-16 bg-[#142B49] text-white relative overflow-hidden">
      {/* Decorative background glow */}
      <div className="absolute -right-20 -bottom-20 w-96 h-96 bg-[#D92332]/20 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -left-20 -top-20 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <div className="inline-flex items-center gap-2 bg-[#D92332] text-white px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-6 shadow-lg">
          <ShieldAlert className="w-4 h-4 animate-pulse" /> 24/7 Emergency Support Hotline
        </div>
        <h2 className="text-3xl sm:text-5xl font-black mb-4 tracking-tight">
          {title}
        </h2>
        <p className="text-base sm:text-lg text-gray-300 max-w-2xl mx-auto mb-10 leading-relaxed">
          {description}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="tel:+916304935877"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-[#D92332] hover:bg-[#b51c28] text-white font-black text-lg px-8 py-4 rounded-2xl shadow-xl transition transform hover:scale-105 animate-pulse"
          >
            <Phone className="w-6 h-6" />
            <span>Call 6304935877</span>
          </a>
          <a
            href="https://wa.me/916304935877?text=Hello%20Venkat%20Ambulance%20Service,%20I%20need%20urgent%20booking%20assistance."
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-[#16834A] hover:bg-[#126b3b] text-white font-bold text-lg px-8 py-4 rounded-2xl shadow-xl transition transform hover:scale-105"
          >
            <MessageSquare className="w-6 h-6" />
            <span>WhatsApp Booking</span>
          </a>
        </div>
      </div>
    </section>
  );
};
