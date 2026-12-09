import React, { useEffect } from 'react';
import { Phone, MessageSquare, ShieldCheck, Clock, MapPin, Ambulance } from 'lucide-react';
import { CTASection } from '../components/CTASection';
import { EnquiryForm } from '../components/EnquiryForm';
export const About: React.FC = () => {
  useEffect(() => {
    document.title = "About Venkat Ambulance Service | Nellore, Andhra Pradesh";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', 'Learn about Venkat Ambulance Service in Nellore, offering 24/7 ambulance transportation and freezer box service enquiries across Andhra Pradesh.');
    }
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#182230]">

      {/* Hero Header */}
      <section className="bg-[#142B49] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-[#D92332] font-bold text-xs sm:text-sm uppercase tracking-wider block mb-3">
            About Our Business
          </span>
          <h1 className="text-3xl sm:text-5xl font-black mb-4">
            About Venkat Ambulance Service
          </h1>
          <p className="text-base sm:text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Your trusted partner for 24/7 emergency ambulance transportation and freezer box services in Nellore and across Andhra Pradesh.
          </p>
        </div>
      </section>

      {/* Content Sections */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
            <div className="lg:col-span-6 space-y-6">
              <h2 className="text-2xl sm:text-4xl font-black text-[#142B49]">
                Dedicated Patient Shifting & Freezer Box Services in Nellore
              </h2>
              <p className="text-base text-gray-600 leading-relaxed">
                Venkat Ambulance Service operates as a dedicated emergency transportation provider based in Nellore, Andhra Pradesh. We specialize in providing reliable ambulance vehicle options including Omni Ambulance, Eeco Ambulance, and Force Tempo Ambulance, alongside specialized freezer box ambulance and standalone freezer box rentals.
              </p>
              <p className="text-base text-gray-600 leading-relaxed">
                Our mission is to make emergency transportation and mortuary transit readily accessible, straightforward, and dependable for individuals and families when they need it most.
              </p>
              <div className="flex items-center gap-4 pt-2">
                <a
                  href="tel:+916304935877"
                  className="bg-[#D92332] hover:bg-[#b51c28] text-white font-bold px-6 py-3.5 rounded-xl transition flex items-center gap-2 shadow"
                >
                  <Phone className="w-4 h-4" /> Call 6304935877
                </a>
                <a
                  href="https://wa.me/916304935877"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#16834A] hover:bg-[#126b3b] text-white font-bold px-6 py-3.5 rounded-xl transition flex items-center gap-2 shadow"
                >
                  <MessageSquare className="w-4 h-4" /> WhatsApp
                </a>
              </div>
            </div>
            <div className="lg:col-span-6">
              <div className="rounded-3xl overflow-hidden shadow-2xl border border-gray-100">
                <img
                  src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1000&q=80"
                  alt="Ambulance service vehicle"
                  className="w-full h-[400px] object-cover"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-10 border-t border-gray-200">
            <div className="bg-gray-50 p-8 rounded-3xl border border-gray-100">
              <div className="w-12 h-12 bg-[#D92332] text-white rounded-2xl flex items-center justify-center font-bold mb-4">
                <Clock className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-[#142B49] mb-2">24/7 Service Commitment</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                We are available around the clock to respond to urgent phone calls and coordinate immediate vehicle dispatch in Nellore and AP.
              </p>
            </div>
            <div className="bg-gray-50 p-8 rounded-3xl border border-gray-100">
              <div className="w-12 h-12 bg-[#142B49] text-white rounded-2xl flex items-center justify-center font-bold mb-4">
                <Ambulance className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-[#142B49] mb-2">Diverse Fleet Options</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                From compact Omni and Eeco ambulances for city navigation to spacious Force Tempo vans and freezer box units.
              </p>
            </div>
            <div className="bg-gray-50 p-8 rounded-3xl border border-gray-100">
              <div className="w-12 h-12 bg-[#16834A] text-white rounded-2xl flex items-center justify-center font-bold mb-4">
                <MapPin className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-[#142B49] mb-2">Nellore & AP Coverage</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Serving Nellore city and providing inter-district transportation connections across all major cities of Andhra Pradesh.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Enquiry Section */}
      <section className="py-16 bg-[#F5F7FA]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <EnquiryForm />
        </div>
      </section>

      <CTASection />
    </div>
  );
};
