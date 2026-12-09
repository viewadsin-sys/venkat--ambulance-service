import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Phone, MessageSquare, CheckCircle2, Clock, MapPin, ShieldCheck, Ambulance, ArrowRight, HeartPulse } from 'lucide-react';
import { FAQSection } from '../components/FAQSection';
import { CTASection } from '../components/CTASection';
import { servicesData } from '../data/services';
import { openWhatsApp, sendEnquiryEmail } from '../utils/enquiry';

export const OmniAmbulance: React.FC = () => {
  useEffect(() => {
    document.title = "Omni Ambulance Service in Nellore | Venkat Ambulance";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', 'Looking for Omni Ambulance Service in Nellore? Contact Venkat Ambulance Service for 24/7 ambulance booking assistance across Andhra Pradesh. Call 6304935877.');
    }
    window.scrollTo(0, 0);
  }, []);

  const omniFaqs = [
    {
      question: "How can I book an Omni Ambulance in Nellore?",
      answer: "You can contact Venkat Ambulance Service at 6304935877. Share your pickup location, destination and transportation requirements to enquire about booking."
    },
    {
      question: "Is Omni Ambulance Service available 24/7?",
      answer: "Venkat Ambulance Service provides 24/7 contact and booking assistance. Vehicle availability should be confirmed when booking."
    },
    {
      question: "Do you provide Omni Ambulance Service outside Nellore?",
      answer: "Venkat Ambulance Service accepts enquiries for Nellore and locations across Andhra Pradesh. Contact the team to confirm availability for your destination."
    },
    {
      question: "Can I book an Omni Ambulance for patient transportation?",
      answer: "You can enquire about Omni ambulance transportation for patient-related journeys. Please discuss the patient's transportation requirements with the booking team."
    },
    {
      question: "How much does Omni Ambulance Service cost in Nellore?",
      answer: "Pricing depends on the journey, pickup location, destination and service requirements. Contact 6304935877 for a quotation."
    },
    {
      question: "Can I book an Omni Ambulance through WhatsApp?",
      answer: "Yes. Contact Venkat Ambulance Service through WhatsApp to share your pickup and destination details and enquire about vehicle availability."
    },
    {
      question: "Can I arrange outstation Omni ambulance transportation?",
      answer: "You can contact the team to enquire about outstation transportation across Andhra Pradesh. Availability and charges must be confirmed before booking."
    },
    {
      question: "What details should I provide when booking?",
      answer: "Share your name, contact number, pickup location, destination, journey requirements and preferred travel time."
    }
  ];

  const relatedServices = servicesData.filter(s => s.id !== 'omni-ambulance');

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#182230]">
      {/* Structured Data JSON-LD */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          "serviceType": "Omni Ambulance Service",
          "provider": {
            "@type": "LocalBusiness",
            "name": "Venkat Ambulance Service",
            "telephone": "+916304935877",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Nellore",
              "addressRegion": "Andhra Pradesh",
              "addressCountry": "IN"
            }
          },
          "areaServed": ["Nellore", "Andhra Pradesh"],
          "description": "24/7 Omni Ambulance Service in Nellore and across Andhra Pradesh for patient shifting and transportation enquiries."
        })}
      </script>


      {/* SECTION 1 – HERO */}
      <section className="bg-[#142B49] text-white py-20 lg:py-28 relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-25">
          <img
            src="https://images.unsplash.com/photo-1587745416684-47953f16f02f?auto=format&fit=crop&w=1920&q=80"
            alt="Omni Ambulance Service in Nellore"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#142B49] via-[#142B49]/90 to-transparent z-10"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 bg-[#D92332] text-white px-4 py-2 rounded-full text-xs sm:text-sm font-extrabold uppercase tracking-wider shadow-lg">
                <Clock className="w-4 h-4" /> 24/7 Booking Assistance
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
                Omni Ambulance Service in Nellore – <span className="text-[#D92332]">24/7 Booking Assistance</span>
              </h1>

              <p className="text-base sm:text-lg text-gray-200 leading-relaxed max-w-2xl">
                Looking for a reliable Omni ambulance service in Nellore? Venkat Ambulance Service provides 24/7 booking assistance for Omni ambulance transportation across Nellore and Andhra Pradesh. Contact our team to check vehicle availability and arrange transportation.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
                <a
                  href="tel:+916304935877"
                  className="inline-flex items-center justify-center gap-3 bg-[#D92332] hover:bg-[#b51c28] text-white font-black text-lg px-8 py-4 rounded-2xl shadow-xl transition transform hover:scale-105 animate-pulse"
                >
                  <Phone className="w-5 h-5" />
                  <span>CALL NOW – 6304935877</span>
                </a>
                <a
                  href="https://wa.me/916304935877?text=Hello%20Venkat%20Ambulance%20Service,%20I%20want%20to%20enquire%20about%20Omni%20Ambulance%20Service%20in%20Nellore."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-3 bg-[#16834A] hover:bg-[#126b3b] text-white font-bold text-lg px-8 py-4 rounded-2xl shadow-xl transition transform hover:scale-105"
                >
                  <MessageSquare className="w-5 h-5" />
                  <span>WHATSAPP BOOKING</span>
                </a>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-6 border-t border-gray-700/60">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-red-500/20 text-[#D92332] flex items-center justify-center font-bold">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="block font-black text-white text-base">24/7</span>
                    <span className="text-xs text-gray-300">Booking Assistance</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-green-500/20 text-[#16834A] flex items-center justify-center font-bold">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="block font-black text-white text-base">Nellore</span>
                    <span className="text-xs text-gray-300">& AP Coverage</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Hero Quick Enquiry Card */}
            <div className="lg:col-span-5">
              <div className="bg-white rounded-3xl p-6 sm:p-8 text-[#182230] shadow-2xl border border-gray-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-red-100 text-[#D92332] flex items-center justify-center font-bold">
                    <Ambulance className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-black text-lg text-[#142B49]">Omni Ambulance Enquiry</h3>
                    <p className="text-xs text-gray-500">Nellore & Andhra Pradesh</p>
                  </div>
                </div>
                <p className="text-sm text-gray-600 mb-6">
                  Call our 24/7 hotline or connect via WhatsApp for immediate Omni ambulance booking assistance.
                </p>
                <div className="space-y-4">
                  <a
                    href="tel:+916304935877"
                    className="w-full flex items-center justify-center gap-3 bg-[#D92332] hover:bg-[#b51c28] text-white font-black py-4 px-6 rounded-2xl shadow-lg transition text-base"
                  >
                    <Phone className="w-5 h-5" /> 6304935877
                  </a>
                  <a
                    href="https://wa.me/916304935877?text=Hello%20Venkat%20Ambulance%20Service,%20I%20want%20to%20enquire%20about%20Omni%20Ambulance%20in%20Nellore."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-3 bg-[#16834A] hover:bg-[#126b3b] text-white font-bold py-4 px-6 rounded-2xl shadow-lg transition text-base"
                  >
                    <MessageSquare className="w-5 h-5" /> WhatsApp Booking
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2 – INTRODUCTION */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <span className="text-[#D92332] font-bold text-xs sm:text-sm uppercase tracking-wider block">
              Service Overview
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#142B49] leading-tight">
              Reliable Omni Ambulance Service in Nellore
            </h2>
            <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
              Venkat Ambulance Service offers Omni ambulance transportation enquiries for customers in Nellore and across Andhra Pradesh. Our Omni ambulance service is intended for people seeking a vehicle-based patient transportation option.
            </p>
            <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
              Whether you require local transportation or need to enquire about an outstation journey, contact our team to discuss the pickup location, destination and availability.
            </p>
            <div className="pt-4">
              <a
                href="tel:+916304935877"
                className="inline-flex items-center gap-2 bg-[#142B49] hover:bg-[#1a385d] text-white font-bold px-8 py-4 rounded-2xl shadow-lg transition"
              >
                <Phone className="w-5 h-5 text-[#D92332]" />
                <span>Call 6304935877 for booking assistance</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 – ABOUT OMNI AMBULANCE */}
      <section className="py-16 sm:py-24 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="text-[#D92332] font-bold text-xs sm:text-sm uppercase tracking-wider block">
                Vehicle Details
              </span>
              <h2 className="text-3xl font-black text-[#142B49]">
                About Our Omni Ambulance Service
              </h2>
              <p className="text-base text-gray-600 leading-relaxed">
                The Maruti Omni ambulance is widely recognized for its compact dimensions, agility in congested city lanes, and reliability. Venkat Ambulance Service coordinates well-maintained Omni vehicles equipped for patient transfer.
              </p>
              <ul className="space-y-3 pt-2">
                <li className="flex items-start gap-3 text-sm text-gray-700">
                  <CheckCircle2 className="w-5 h-5 text-[#16834A] flex-shrink-0 mt-0.5" />
                  <span>Omni ambulance transportation for patient shifting</span>
                </li>
                <li className="flex items-start gap-3 text-sm text-gray-700">
                  <CheckCircle2 className="w-5 h-5 text-[#16834A] flex-shrink-0 mt-0.5" />
                  <span>Local patient transportation enquiries in Nellore</span>
                </li>
                <li className="flex items-start gap-3 text-sm text-gray-700">
                  <CheckCircle2 className="w-5 h-5 text-[#16834A] flex-shrink-0 mt-0.5" />
                  <span>Outstation transportation enquiries across Andhra Pradesh</span>
                </li>
                <li className="flex items-start gap-3 text-sm text-gray-700">
                  <CheckCircle2 className="w-5 h-5 text-[#16834A] flex-shrink-0 mt-0.5" />
                  <span>Dedicated booking assistance and transparent coordination</span>
                </li>
                <li className="flex items-start gap-3 text-sm text-gray-700">
                  <CheckCircle2 className="w-5 h-5 text-[#16834A] flex-shrink-0 mt-0.5" />
                  <span>Vehicle availability confirmation prior to dispatch</span>
                </li>
              </ul>
            </div>
            <div className="lg:col-span-6">
              <div className="rounded-3xl overflow-hidden shadow-2xl border border-gray-200">
                <img
                  src="https://images.unsplash.com/photo-1587745416684-47953f16f02f?auto=format&fit=crop&w=1000&q=80"
                  alt="Omni Ambulance Service in Nellore"
                  className="w-full h-[400px] object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4 – WHEN TO ENQUIRE ABOUT OMNI AMBULANCE */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#D92332] font-bold text-xs sm:text-sm uppercase tracking-wider block mb-2">
              Use Cases
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#142B49] mb-4">
              When Can You Request an Omni Ambulance?
            </h2>
            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              Our Omni ambulance service handles various patient transfer and transit needs in Nellore and surrounding districts.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: 'Local Patient Transportation', desc: 'Shifting patients between homes and hospitals within Nellore city neighborhoods.' },
              { title: 'Hospital-Related Transportation', desc: 'Routine hospital visits, diagnostic test transfers, and scheduled appointments.' },
              { title: 'Facility-to-Facility Transfer', desc: 'Transferring patients from local clinics to advanced medical centers.' },
              { title: 'Planned Transportation Requirements', desc: 'Pre-scheduled patient discharges and transit coordination.' },
              { title: 'Outstation Patient Enquiries', desc: 'Long-distance patient transportation enquiries connecting Nellore to other AP cities.' }
            ].map((item, idx) => (
              <div key={idx} className="bg-gray-50 p-8 rounded-3xl border border-gray-100 shadow-sm">
                <div className="w-12 h-12 rounded-2xl bg-[#D92332] text-white flex items-center justify-center font-bold mb-6">
                  0{idx + 1}
                </div>
                <h3 className="text-xl font-bold text-[#142B49] mb-3">{item.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5 – WHY CONTACT VENKAT AMBULANCE SERVICE? */}
      <section className="py-16 sm:py-24 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#D92332] font-bold text-xs sm:text-sm uppercase tracking-wider block mb-2">
              Our Advantages
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#142B49] mb-4">
              Why Choose Venkat Ambulance Service in Nellore?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: '24/7 Contact Availability', desc: 'Our helpline is active around the clock for urgent enquiries and assistance.' },
              { title: 'Omni Ambulance Booking Enquiries', desc: 'Dedicated booking coordination specifically for Omni ambulance vehicles.' },
              { title: 'Nellore-Based Service', desc: 'Locally rooted in Nellore with deep familiarity with local routes and medical facilities.' },
              { title: 'Andhra Pradesh Coverage', desc: 'Coordinating transportation across Nellore and major cities throughout AP.' },
              { title: 'Convenient Phone Booking', desc: 'Direct calling at 6304935877 for immediate assistance.' },
              { title: 'WhatsApp Enquiry Facility', desc: 'Quick and convenient chat support via WhatsApp.' }
            ].map((item, idx) => (
              <div key={idx} className="bg-white p-8 rounded-3xl border border-gray-200 shadow-sm">
                <div className="w-10 h-10 rounded-xl bg-[#142B49] text-white flex items-center justify-center font-bold mb-4">
                  ✓
                </div>
                <h3 className="text-lg font-bold text-[#142B49] mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6 – SERVICE COVERAGE */}
      <section className="py-16 sm:py-24 bg-[#142B49] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl space-y-6">
          <span className="text-[#D92332] font-bold text-xs uppercase tracking-wider block">
            Service Coverage
          </span>
          <h2 className="text-3xl sm:text-4xl font-black">
            Omni Ambulance Service in Nellore and Andhra Pradesh
          </h2>
          <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
            Customers can enquire about service availability in Nellore and other locations across Andhra Pradesh. We coordinate reliable vehicle dispatch for both local and outstation requirements.
          </p>
          <div className="inline-block bg-white/10 px-6 py-3 rounded-2xl border border-white/20 text-white font-bold">
            Primary Hub: Nellore, Andhra Pradesh
          </div>
        </div>
      </section>

      {/* SECTION 7 – HOW TO BOOK */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#D92332] font-bold text-xs sm:text-sm uppercase tracking-wider block mb-2">
              Booking Guide
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#142B49] mb-4">
              How to Book an Omni Ambulance in Nellore
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-12">
            {[
              { step: 'Step 1', title: 'Call 6304935877', desc: 'Contact our 24/7 hotline.' },
              { step: 'Step 2', title: 'Explain Requirements', desc: 'Discuss your transit needs.' },
              { step: 'Step 3', title: 'Share Locations', desc: 'Provide pickup and destination.' },
              { step: 'Step 4', title: 'Confirm Availability', desc: 'Check charges and vehicle readiness.' },
              { step: 'Step 5', title: 'Arrange Transit', desc: 'Complete booking coordination.' }
            ].map((item, idx) => (
              <div key={idx} className="bg-gray-50 p-6 rounded-3xl border border-gray-100 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-black text-[#D92332] uppercase tracking-wider block mb-2">{item.step}</span>
                  <h3 className="text-base font-bold text-[#142B49] mb-1">{item.title}</h3>
                  <p className="text-xs text-gray-600">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <a
              href="https://wa.me/916304935877?text=Hello%20Venkat%20Ambulance%20Service,%20I%20want%20to%20book%20Omni%20Ambulance%20in%20Nellore."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-[#16834A] hover:bg-[#126b3b] text-white font-bold px-8 py-4 rounded-2xl shadow-xl transition"
            >
              <MessageSquare className="w-5 h-5" />
              <span>WhatsApp Booking for Omni Ambulance</span>
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 8 – RELATED SERVICES */}
      <section className="py-16 sm:py-24 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#D92332] font-bold text-xs sm:text-sm uppercase tracking-wider block mb-2">
              More Options
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#142B49] mb-4">
              Explore Our Other Ambulance Services
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedServices.map((service) => (
              <div key={service.id} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200 flex flex-col justify-between">
                <div>
                  <img src={service.image} alt={service.title} className="w-full h-36 object-cover rounded-xl mb-4" />
                  <h3 className="text-lg font-bold text-[#142B49] mb-2">{service.title}</h3>
                  <p className="text-xs text-gray-600 mb-4">{service.shortDesc}</p>
                </div>
                <Link
                  to={`/${service.slug}/`}
                  className="inline-flex items-center gap-1 text-sm font-bold text-[#D92332] hover:underline"
                >
                  <span>View Details</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 9 – SEO FAQ */}
      <FAQSection 
        faqs={omniFaqs} 
        title="Frequently Asked Questions About Omni Ambulance Service in Nellore" 
        subtitle="Find answers to common questions regarding Omni ambulance bookings and transportation enquiries in Nellore and Andhra Pradesh." 
      />

      {/* SECTION 10 – ENQUIRY FORM */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#F5F7FA] rounded-3xl p-6 sm:p-10 border border-gray-200 shadow-xl">
            <div className="text-center max-w-xl mx-auto mb-8">
              <span className="text-[#D92332] font-bold text-xs uppercase tracking-wider block mb-1">
                Quick Enquiries
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-[#142B49]">
                Book Omni Ambulance Service in Nellore
              </h2>
            </div>
            
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const data = new FormData(e.currentTarget);
                const text = [
                  'Hello Venkat Ambulance Service,',
                  '',
                  `My Name: ${String(data.get('name') || 'Customer')}`,
                  `Phone: ${String(data.get('phone') || '')}`,
                  'Service: Omni Ambulance Service',
                  `Pickup: ${String(data.get('pickup') || '')}`,
                  `Destination: ${String(data.get('destination') || '')}`,
                  `Date: ${String(data.get('date') || 'Immediate')}`,
                  `Time: ${String(data.get('time') || 'Anytime')}`,
                  `Message: ${String(data.get('requirements') || '-')}`
                ].join('\n');
                const url = `https://wa.me/916304935877?text=${encodeURIComponent(text)}`;
                openWhatsApp(url);
                void sendEnquiryEmail({
                  name: String(data.get('name') || ''),
                  phone: String(data.get('phone') || ''),
                  service: 'Omni Ambulance Service',
                  pickup: String(data.get('pickup') || ''),
                  destination: String(data.get('destination') || ''),
                  date: String(data.get('date') || ''),
                  time: String(data.get('time') || ''),
                  message: String(data.get('requirements') || ''),
                  source: 'Omni Ambulance page'
                });
              }}
              className="space-y-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-700 mb-2">Full Name *</label>
                  <input type="text" name="name" required placeholder="Enter full name" className="w-full bg-white border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#D92332]" />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-700 mb-2">Mobile Number *</label>
                  <input type="tel" name="phone" required placeholder="10-digit mobile number" className="w-full bg-white border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#D92332]" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-700 mb-2">Pickup Location *</label>
                  <input type="text" name="pickup" required placeholder="Nellore area / Hospital" className="w-full bg-white border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#D92332]" />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-700 mb-2">Destination *</label>
                  <input type="text" name="destination" required placeholder="Hospital / City" className="w-full bg-white border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#D92332]" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-700 mb-2">Preferred Date</label>
                  <input type="date" name="date" className="w-full bg-white border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#D92332]" />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-700 mb-2">Preferred Time</label>
                  <input type="time" name="time" className="w-full bg-white border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#D92332]" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-gray-700 mb-2">Additional Requirements</label>
                <textarea name="requirements" rows={3} placeholder="Provide any additional details regarding your journey..." className="w-full bg-white border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#D92332]"></textarea>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full bg-[#16834A] hover:bg-[#126b3b] text-white font-bold py-4 rounded-2xl shadow-lg transition flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-5 h-5" /> Send Enquiry on WhatsApp
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* SECTION 11 – FINAL CTA */}
      <CTASection 
        title="Need an Omni Ambulance in Nellore?" 
        description="Contact Venkat Ambulance Service for 24/7 booking assistance. Call our team to discuss your transportation requirements and confirm vehicle availability." 
      />
    </div>
  );
};
