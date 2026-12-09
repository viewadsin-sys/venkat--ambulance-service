import React from 'react';

const WHATSAPP_HREF =
  'https://wa.me/916304935877?text=Hey%20Venkat%20Ambulance%2C%20I%20need%20ambulance%20booking%20assistance.';

export const FloatingWhatsApp: React.FC = () => {
  return (
    <a
      href={WHATSAPP_HREF}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Venkat Ambulance Service on WhatsApp"
      className="group fixed right-4 bottom-[76px] md:right-6 md:bottom-6 z-50 inline-flex items-center gap-2 rounded-full bg-[#25D366] hover:bg-[#1EBE5A] text-white shadow-xl ring-1 ring-black/10 transition-transform duration-200 hover:scale-105 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#25D366]/50"
    >
      <span className="relative flex items-center justify-center w-14 h-14">
        <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-40 motion-safe:animate-ping motion-reduce:hidden" aria-hidden="true" />
        <svg viewBox="0 0 24 24" className="relative w-7 h-7 fill-current" aria-hidden="true">
          <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.24-.46-2.36-1.46-.87-.78-1.46-1.74-1.63-2.03-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.68-1.63-.93-2.23-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.03 1.01-1.03 2.46 0 1.45 1.06 2.85 1.2 3.05.15.2 2.08 3.18 5.04 4.46.7.3 1.25.48 1.68.62.7.22 1.34.19 1.85.11.56-.08 1.73-.71 1.97-1.39.25-.68.25-1.26.17-1.38-.07-.12-.27-.2-.57-.35zM12.05 21.5h-.01a9.4 9.4 0 0 1-4.76-1.3l-.34-.2-3.54.93.95-3.45-.22-.36a9.36 9.36 0 0 1-1.44-5A9.45 9.45 0 0 1 18.7 5.4a9.35 9.35 0 0 1 2.76 6.66 9.45 9.45 0 0 1-9.41 9.44zM21.5 3.5A11.32 11.32 0 0 0 12.05.25C5.8.25.72 5.32.72 11.57c0 2 .52 3.95 1.51 5.67L.6 23.75l6.66-1.74a11.3 11.3 0 0 0 4.79 1.07h.01c6.25 0 11.33-5.08 11.33-11.33 0-3.03-1.18-5.87-3.32-8.01z" />
        </svg>
      </span>
      <span className="hidden lg:block pr-5 pl-0 font-bold text-sm whitespace-nowrap">
        WhatsApp Us
      </span>
    </a>
  );
};
