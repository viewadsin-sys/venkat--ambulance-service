import React from 'react';
import { Phone, MessageSquare, FileText } from 'lucide-react';

interface MobileBookingBarProps {
  onEnquireClick?: () => void;
}

export const MobileBookingBar: React.FC<MobileBookingBarProps> = ({ onEnquireClick }) => {
  const scrollToEnquiry = () => {
    if (onEnquireClick) {
      onEnquireClick();
    } else {
      const el = document.getElementById('enquiry-form-section');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.location.href = '/contact-us/';
      }
    }
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-[#142B49] border-t border-gray-700 p-2.5 flex items-center justify-around md:hidden shadow-2xl">
      <a
        href="tel:+916304935877"
        className="flex-1 flex flex-col items-center justify-center bg-[#D92332] text-white py-2 px-1 rounded-xl font-bold text-xs shadow hover:bg-[#b51c28] transition"
      >
        <Phone className="w-4 h-4 mb-0.5 animate-bounce" />
        <span>Call Ambulance</span>
      </a>
      <div className="w-px h-8 bg-gray-600 mx-1"></div>
      <a
        href="https://wa.me/916304935877?text=Hello%20Venkat%20Ambulance%20Service,%20I%20need%20urgent%20booking%20assistance."
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 flex flex-col items-center justify-center bg-[#16834A] text-white py-2 px-1 rounded-xl font-bold text-xs shadow hover:bg-[#126b3b] transition"
      >
        <MessageSquare className="w-4 h-4 mb-0.5" />
        <span>WhatsApp</span>
      </a>
      <div className="w-px h-8 bg-gray-600 mx-1"></div>
      <button
        onClick={scrollToEnquiry}
        className="flex-1 flex flex-col items-center justify-center bg-white text-[#142B49] py-2 px-1 rounded-xl font-bold text-xs shadow hover:bg-gray-100 transition"
      >
        <FileText className="w-4 h-4 mb-0.5 text-[#D92332]" />
        <span>Enquire Now</span>
      </button>
    </div>
  );
};
