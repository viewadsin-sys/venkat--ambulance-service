import React, { useEffect } from 'react';
import { Phone, MessageSquare, MapPin, Clock, ShieldAlert } from 'lucide-react';
import { EnquiryForm } from '../components/EnquiryForm';
import { CTASection } from '../components/CTASection';

export const Contact: React.FC = () => {
  useEffect(() => {
    document.title = "Contact Venkat Ambulance Service Nellore | Call 6304935877";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', 'Contact Venkat Ambulance Service for 24/7 ambulance and freezer box booking enquiries in Nellore and Andhra Pradesh. Call 6304935877.');
    }
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#182230]">

      {/* Hero Header */}
      <section className="bg-[#142B49] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-[#D92332] font-bold text-xs sm:text-sm uppercase tracking-wider block mb-3">
            24/7 Helpline
          </span>
          <h1 className="text-3xl sm:text-5xl font-black mb-4">
            Contact Venkat Ambulance Service
          </h1>
          <p className="text-base sm:text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Reach out to our team anytime for immediate ambulance booking assistance, patient shifting, or freezer box service enquiries in Nellore and across Andhra Pradesh.
          </p>
        </div>
      </section>

      {/* Contact Cards & Form */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            {/* Phone Card */}
            <div className="bg-red-50 border border-red-200 p-8 rounded-3xl text-center shadow-sm">
              <div className="w-16 h-16 bg-[#D92332] text-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                <Phone className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-[#142B49] mb-2">Emergency Phone Call</h3>
              <p className="text-sm text-gray-600 mb-6">Call us directly anytime for immediate dispatch and booking assistance.</p>
              <a
                href="tel:+916304935877"
                className="inline-block bg-[#D92332] hover:bg-[#b51c28] text-white font-black text-lg px-8 py-3.5 rounded-2xl shadow transition animate-pulse"
              >
                6304935877
              </a>
            </div>

            {/* WhatsApp Card */}
            <div className="bg-green-50 border border-green-200 p-8 rounded-3xl text-center shadow-sm">
              <div className="w-16 h-16 bg-[#16834A] text-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                <MessageSquare className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-[#142B49] mb-2">WhatsApp Booking</h3>
              <p className="text-sm text-gray-600 mb-6">Send your requirements instantly over WhatsApp for quick coordination.</p>
              <a
                href="https://wa.me/916304935877?text=Hello%20Venkat%20Ambulance%20Service,%20I%20need%20booking%20assistance."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-[#16834A] hover:bg-[#126b3b] text-white font-black text-lg px-8 py-3.5 rounded-2xl shadow transition"
              >
                Chat on WhatsApp
              </a>
            </div>

            {/* Coverage Card */}
            <div className="bg-blue-50 border border-blue-200 p-8 rounded-3xl text-center shadow-sm">
              <div className="w-16 h-16 bg-[#142B49] text-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                <MapPin className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-[#142B49] mb-2">Service Coverage</h3>
              <p className="text-sm text-gray-600 mb-6">Nellore headquarters with statewide service coordination across Andhra Pradesh.</p>
              <div className="inline-block bg-[#142B49] text-white font-bold text-sm px-6 py-3 rounded-2xl">
                24/7 Operational
              </div>
            </div>
          </div>

          <div className="max-w-4xl mx-auto">
            <EnquiryForm />
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
};
