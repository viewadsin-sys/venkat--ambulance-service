import React, { useEffect } from 'react';
import { Phone, MessageSquare, Camera } from 'lucide-react';
import { GalleryGrid } from '../components/GalleryGrid';
import { CTASection } from '../components/CTASection';

export const Gallery: React.FC = () => {
  useEffect(() => {
    document.title = 'Ambulance Photos Gallery | Venky Ambulance Services Nellore';
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Photo gallery of Omni, Eeco and Force Tempo ambulances of Venky Ambulance Services in Nellore. See the vehicles and interior stretcher arrangements. Call 6304935877.'
      );
    }
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#182230]">
      <section className="bg-[#142B49] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-[#D92332] font-bold text-xs sm:text-sm uppercase tracking-wider block mb-3">
            <Camera className="w-4 h-4 inline-block mr-1 -mt-0.5" /> Our Vehicles
          </span>
          <h1 className="text-3xl sm:text-5xl font-black mb-4">Ambulance Photo Gallery</h1>
          <p className="text-base sm:text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Photos of the Omni, Eeco and Force Tempo ambulances of Venky Ambulance Services in
            Nellore, including the stretcher area inside each vehicle. Tap a photo to see it
            larger.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <GalleryGrid />
        </div>
      </section>

      <section className="py-14 bg-[#F5F7FA]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-black text-[#142B49] mb-3">
            Want to Book One of These Ambulances?
          </h2>
          <p className="text-gray-600 mb-8 leading-relaxed">
            Call or message our team with your pickup and destination details. We will confirm
            vehicle availability and booking arrangements for your journey.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="tel:+916304935877"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#D92332] hover:bg-[#b51c28] text-white font-bold px-7 py-3.5 rounded-xl shadow-lg transition"
            >
              <Phone className="w-5 h-5" /> Call 6304935877
            </a>
            <a
              href="https://wa.me/916304935877?text=Hello%20Venky%20Ambulance%20Services,%20I%20saw%20the%20ambulance%20photos%20on%20your%20website%20and%20I%20want%20to%20enquire%20about%20booking."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#16834A] hover:bg-[#126b3b] text-white font-bold px-7 py-3.5 rounded-xl shadow-lg transition"
            >
              <MessageSquare className="w-5 h-5" /> WhatsApp Enquiry
            </a>
          </div>
        </div>
      </section>

      <CTASection
        title="Need an Ambulance Now?"
        description="Venky Ambulance Services gives 24/7 booking assistance in Nellore and across Andhra Pradesh."
      />
    </div>
  );
};
