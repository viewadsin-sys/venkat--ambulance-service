import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, MessageSquare, CheckCircle2, Clock, MapPin, Ambulance, ArrowRight, ShieldCheck, FileText } from 'lucide-react';
import { FAQSection } from '../components/FAQSection';
import { CTASection } from '../components/CTASection';
import { servicesData } from '../data/services';
import { openWhatsApp, sendEnquiryEmail } from '../utils/enquiry';
import '../styles/EecoAmbulance.css';

export const EecoAmbulance: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    pickup: '',
    destination: '',
    date: '',
    requirements: ''
  });

  useEffect(() => {
    document.title = "Eeco Ambulance Service in Nellore | Venkat Ambulance";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', 'Looking for Eeco Ambulance Service in Nellore? Contact Venkat Ambulance Service for booking assistance across Nellore and Andhra Pradesh. Call 6304935877.');
    }
    window.scrollTo(0, 0);
  }, []);

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const whatsappText = `Hello Venkat Ambulance Service,%0A%0AMy Name: ${encodeURIComponent(formData.name)}%0APhone: ${encodeURIComponent(formData.phone)}%0AService: Eeco Ambulance Service in Nellore%0APickup: ${encodeURIComponent(formData.pickup)}%0ADestination: ${encodeURIComponent(formData.destination)}%0ADate: ${encodeURIComponent(formData.date || 'Immediate')}%0ARequirements: ${encodeURIComponent(formData.requirements)}`;
    openWhatsApp(`https://wa.me/916304935877?text=${whatsappText}`);
    void sendEnquiryEmail({
      name: formData.name,
      phone: formData.phone,
      service: 'Eeco Ambulance Service',
      pickup: formData.pickup,
      destination: formData.destination,
      date: formData.date,
      message: formData.requirements,
      source: 'Eeco Ambulance page'
    });
  };

  const eecoFaqs = [
    {
      question: "How can I book an Eeco ambulance in Nellore?",
      answer: "You can book or enquire about an Eeco ambulance by calling Venkat Ambulance Service at 6304935877, messaging us on WhatsApp, or submitting our website enquiry form."
    },
    {
      question: "What is the contact number for Eeco ambulance booking?",
      answer: "The direct contact number for Eeco ambulance booking and service enquiries is 6304935877, available 24/7."
    },
    {
      question: "Is Eeco ambulance booking assistance available 24/7?",
      answer: "Yes, Venkat Ambulance Service provides 24/7 booking assistance and enquiry support for Eeco ambulance transportation."
    },
    {
      question: "Can I enquire about Eeco ambulance transportation outside Nellore?",
      answer: "Yes, you can enquire about Eeco ambulance transportation connecting Nellore to other cities and districts across Andhra Pradesh."
    },
    {
      question: "Can I book an Eeco ambulance for hospital discharge transportation?",
      answer: "Yes, many families enquire about Eeco ambulances for comfortable hospital discharge transportation back home."
    },
    {
      question: "How can I check Eeco ambulance availability?",
      answer: "You can instantly check availability by calling 6304935877 or sending a WhatsApp message with your pickup and destination details."
    },
    {
      question: "What details should I provide when booking?",
      answer: "Please provide your full name, contact number, pickup location, destination, preferred travel date, and any specific journey requirements."
    },
    {
      question: "How can I enquire about Eeco ambulance charges?",
      answer: "Charges depend on the distance, route, and journey requirements. Contact our team at 6304935877 for transparent quotation and booking assistance."
    }
  ];

  const relatedServices = servicesData.filter(s => s.id !== 'eeco-ambulance');

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#182230]">
      {/* Structured Data JSON-LD */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          "serviceType": "Eeco Ambulance Service",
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
          "description": "Eeco Ambulance Service in Nellore offering 24/7 patient transportation booking assistance across Andhra Pradesh."
        })}
      </script>


      {/* SECTION 1 – HERO SECTION */}
      <section className="eeco-hero-bg text-white py-20 lg:py-28 relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=1920&q=80"
            alt="Eeco Ambulance Service in Nellore"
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
                Eeco Ambulance Service in Nellore – <span className="text-[#D92332]">24/7 Booking Assistance</span>
              </h1>

              <p className="text-base sm:text-lg text-gray-200 leading-relaxed max-w-2xl">
                Looking for an Eeco ambulance service in Nellore? Venkat Ambulance Service provides booking assistance for Eeco ambulance transportation in Nellore and across Andhra Pradesh. Contact our team to enquire about vehicle availability, pickup details and your transportation requirements.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
                <a
                  href="tel:+916304935877"
                  className="inline-flex items-center justify-center gap-3 bg-[#D92332] hover:bg-[#b51c28] text-white font-black text-lg px-8 py-4 rounded-2xl shadow-xl transition transform hover:scale-105 animate-pulse"
                >
                  <Phone className="w-5 h-5" />
                  <span>Call Now – 6304935877</span>
                </a>
                <a
                  href="https://wa.me/916304935877?text=Hello%20Venkat%20Ambulance%20Service,%20I%20want%20to%20enquire%20about%20Eeco%20Ambulance%20Service%20in%20Nellore."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-3 bg-[#16834A] hover:bg-[#126b3b] text-white font-bold text-lg px-8 py-4 rounded-2xl shadow-xl transition transform hover:scale-105"
                >
                  <MessageSquare className="w-5 h-5" />
                  <span>WhatsApp Booking</span>
                </a>
                <a
                  href="#eeco-enquiry-form"
                  className="inline-flex items-center justify-center gap-3 bg-white text-[#142B49] hover:bg-gray-100 font-bold text-lg px-8 py-4 rounded-2xl shadow-xl transition"
                >
                  <FileText className="w-5 h-5 text-[#D92332]" />
                  <span>Enquire Now</span>
                </a>
              </div>
            </div>

            {/* Hero Image / Card */}
            <div className="lg:col-span-5">
              <div className="bg-white rounded-3xl p-6 sm:p-8 text-[#182230] shadow-2xl border border-gray-100">
                <div className="rounded-2xl overflow-hidden mb-6 shadow-md">
                  <img
                    src="https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=800&q=80"
                    alt="Eeco Ambulance Vehicle"
                    className="w-full h-56 object-cover"
                  />
                </div>
                <h3 className="font-black text-lg text-[#142B49] mb-2">Eeco Ambulance Hotline</h3>
                <p className="text-sm text-gray-600 mb-6">
                  Available 24/7 for patient transportation enquiries in Nellore & Andhra Pradesh.
                </p>
                <a
                  href="tel:+916304935877"
                  className="w-full flex items-center justify-center gap-3 bg-[#D92332] hover:bg-[#b51c28] text-white font-black py-4 px-6 rounded-2xl shadow-lg transition text-base"
                >
                  <Phone className="w-5 h-5" /> 6304935877
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2 – INTRODUCTION SECTION */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <span className="text-[#D92332] font-bold text-xs sm:text-sm uppercase tracking-wider block">
              Reliable Transportation
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#142B49] leading-tight">
              Reliable Eeco Ambulance Booking in Nellore
            </h2>
            <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
              When arranging patient transportation, choosing a suitable vehicle and confirming the travel arrangements are important. Venkat Ambulance Service helps customers enquire about Eeco ambulance transportation in Nellore and other locations across Andhra Pradesh.
            </p>
            <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
              Whether you need local transportation or wish to enquire about an outstation journey, contact our team with your pickup location, destination and preferred travel time. We can help you check the available arrangements and booking details.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 3 – ABOUT EECO AMBULANCE SERVICE */}
      <section className="py-16 sm:py-24 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="text-[#D92332] font-bold text-xs sm:text-sm uppercase tracking-wider block">
                Vehicle Overview
              </span>
              <h2 className="text-3xl font-black text-[#142B49]">
                About Our Eeco Ambulance Transportation Service
              </h2>
              <p className="text-base text-gray-600 leading-relaxed">
                The Maruti Eeco ambulance provides an optimal balance of interior cabin space, economy, and reliable performance. Venkat Ambulance Service coordinates well-maintained Eeco ambulances designed for patient transfer and comfortable riding.
              </p>
              <p className="text-base text-gray-600 leading-relaxed">
                Customers can easily contact our team to enquire about vehicle suitability for their specific journey, check driver availability, and coordinate seamless transit arrangements in Nellore and AP.
              </p>
              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="bg-white p-4 rounded-2xl border border-gray-200">
                  <h4 className="font-bold text-[#142B49] text-sm mb-1">Comfortable Cabin</h4>
                  <p className="text-xs text-gray-600">Designed for smooth patient transit</p>
                </div>
                <div className="bg-white p-4 rounded-2xl border border-gray-200">
                  <h4 className="font-bold text-[#142B49] text-sm mb-1">24/7 Enquiries</h4>
                  <p className="text-xs text-gray-600">Always available to assist you</p>
                </div>
              </div>
            </div>
            <div className="lg:col-span-6">
              <div className="rounded-3xl overflow-hidden shadow-2xl border border-gray-200">
                <img
                  src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1000&q=80"
                  alt="Eeco Ambulance Vehicle"
                  className="w-full h-[400px] object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4 – WHEN TO ENQUIRE ABOUT AN EECO AMBULANCE */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#D92332] font-bold text-xs sm:text-sm uppercase tracking-wider block mb-2">
              Travel Requirements
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#142B49] mb-4">
              Eeco Ambulance Transportation for Different Travel Requirements
            </h2>
            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              Vehicle suitability and availability must be confirmed before booking. Here are the common travel scenarios for our Eeco ambulance service:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: 'Local Patient Transportation Enquiries', desc: 'Enquire about shifting patients safely between residences and local clinics within Nellore.' },
              { title: 'Hospital-to-Hospital Transportation Enquiries', desc: 'Coordinate transfers between healthcare facilities or specialized diagnostic centers.' },
              { title: 'Discharge Transportation Enquiries', desc: 'Comfortable transit arrangements for patients returning home after hospital discharge.' },
              { title: 'Planned Patient Travel', desc: 'Pre-scheduled routine hospital visits and regular treatment checkups.' },
              { title: 'Outstation Transportation Enquiries', desc: 'Long-distance patient transfer enquiries connecting Nellore to other cities across Andhra Pradesh.' }
            ].map((item, idx) => (
              <div key={idx} className="eeco-card-hover bg-gray-50 p-8 rounded-3xl border border-gray-200 flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-[#D92332] text-white flex items-center justify-center font-bold mb-6">
                    0{idx + 1}
                  </div>
                  <h3 className="text-xl font-bold text-[#142B49] mb-3">{item.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
                </div>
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
              Why Choose Us
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#142B49] mb-4">
              Why Choose Venkat Ambulance Service in Nellore?
            </h2>
            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              We provide transparent, straightforward, and reliable assistance backed by verified business commitments:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: '24/7 Booking Assistance', desc: 'Always available around the clock to answer your urgent calls and enquiries.' },
              { title: 'Service Enquiries from Nellore', desc: 'Locally rooted in Nellore with prompt coordination for city neighborhoods.' },
              { title: 'Coverage Enquiries Across Andhra Pradesh', desc: 'Coordinating transit support across major cities and districts in AP.' },
              { title: 'Phone Booking Support', desc: 'Direct calling at 6304935877 for immediate verbal assistance.' },
              { title: 'WhatsApp Booking Option', desc: 'Convenient chat support to share pickup and destination details easily.' },
              { title: 'Website Enquiry Facility', desc: 'Online form submission for structured transit planning.' }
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
            Eeco Ambulance Booking in Nellore and Andhra Pradesh
          </h2>
          <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
            Customers can contact Venkat Ambulance Service for Nellore and other Andhra Pradesh location enquiries. Confirm availability for your specific pickup and destination by reaching out to our team today.
          </p>
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="tel:+916304935877"
              className="bg-[#D92332] hover:bg-[#b51c28] text-white font-bold px-8 py-4 rounded-2xl shadow-xl transition"
            >
              Call 6304935877 to Confirm Availability
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 7 – HOW TO BOOK AN EECO AMBULANCE */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#D92332] font-bold text-xs sm:text-sm uppercase tracking-wider block mb-2">
              Simple Steps
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#142B49] mb-4">
              How to Book an Eeco Ambulance in Nellore
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
            {[
              { step: 'Step 1', title: 'Contact Venkat Ambulance', desc: 'Call 6304935877 or message on WhatsApp.' },
              { step: 'Step 2', title: 'Share Locations', desc: 'Provide your pickup location and destination.' },
              { step: 'Step 3', title: 'Confirm Availability', desc: 'Check vehicle availability and booking details.' },
              { step: 'Step 4', title: 'Finalize Booking', desc: 'Complete coordination with our team.' }
            ].map((item, idx) => (
              <div key={idx} className="bg-gray-50 p-8 rounded-3xl border border-gray-200 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-black text-[#D92332] uppercase tracking-wider block mb-2">{item.step}</span>
                  <h3 className="text-lg font-bold text-[#142B49] mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-600">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="tel:+916304935877"
              className="bg-[#D92332] hover:bg-[#b51c28] text-white font-bold px-8 py-4 rounded-2xl shadow-lg transition flex items-center gap-2"
            >
              <Phone className="w-5 h-5" /> Call Now – 6304935877
            </a>
            <a
              href="https://wa.me/916304935877?text=Hello%20Venkat%20Ambulance%20Service,%20I%20want%20to%20book%20Eeco%20Ambulance."
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#16834A] hover:bg-[#126b3b] text-white font-bold px-8 py-4 rounded-2xl shadow-lg transition flex items-center gap-2"
            >
              <MessageSquare className="w-5 h-5" /> WhatsApp Booking
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 8 – FREQUENTLY ASKED QUESTIONS */}
      <FAQSection 
        faqs={eecoFaqs} 
        title="Frequently Asked Questions About Eeco Ambulance Service in Nellore" 
        subtitle="Honest answers regarding Eeco ambulance bookings, availability, and service enquiries in Nellore and Andhra Pradesh." 
      />

      {/* SECTION 9 – ENQUIRY FORM */}
      <section id="eeco-enquiry-form" className="py-16 sm:py-24 bg-[#F5F7FA]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl p-6 sm:p-12 border border-gray-200 shadow-xl">
            <div className="text-center max-w-xl mx-auto mb-8">
              <span className="text-[#D92332] font-bold text-xs uppercase tracking-wider block mb-1">
                Website Enquiry
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-[#142B49]">
                Enquire About Eeco Ambulance Service in Nellore
              </h2>
              <p className="text-sm text-gray-600 mt-2">
                Fill in your details below and submit your enquiry. You can also send the details directly via WhatsApp.
              </p>
            </div>

            <form onSubmit={handleFormSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-700 mb-2">Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleFormChange}
                    placeholder="Enter your full name"
                    className="w-full bg-gray-50 border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#D92332]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-700 mb-2">Mobile Number *</label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleFormChange}
                    placeholder="10-digit mobile number"
                    className="w-full bg-gray-50 border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#D92332]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-700 mb-2">Pickup Location *</label>
                  <input
                    type="text"
                    name="pickup"
                    required
                    value={formData.pickup}
                    onChange={handleFormChange}
                    placeholder="Nellore area / Hospital"
                    className="w-full bg-gray-50 border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#D92332]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-700 mb-2">Destination *</label>
                  <input
                    type="text"
                    name="destination"
                    required
                    value={formData.destination}
                    onChange={handleFormChange}
                    placeholder="Hospital / City"
                    className="w-full bg-gray-50 border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#D92332]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-gray-700 mb-2">Travel Date</label>
                <input
                  type="text"
                  name="date"
                  value={formData.date}
                  onChange={handleFormChange}
                  placeholder="e.g. Immediate / Today / Specific Date"
                  className="w-full bg-gray-50 border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#D92332]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-gray-700 mb-2">Additional Requirements</label>
                <textarea
                  name="requirements"
                  rows={3}
                  value={formData.requirements}
                  onChange={handleFormChange}
                  placeholder="Provide any specific patient requirements or additional details..."
                  className="w-full bg-gray-50 border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#D92332]"
                ></textarea>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-4">
                <button
                  type="submit"
                  className="flex-1 bg-[#16834A] hover:bg-[#126b3b] text-white font-bold py-4 px-6 rounded-2xl shadow-lg transition flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-5 h-5" /> Enquire About Eeco Ambulance via WhatsApp
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* SECTION 10 – FINAL CTA SECTION */}
      <CTASection 
        title="Need an Eeco Ambulance in Nellore?" 
        description="Contact Venkat Ambulance Service for Eeco ambulance booking assistance. Share your travel details and enquire about availability across Nellore and Andhra Pradesh." 
      />

      {/* RELATED SERVICES & INTERNAL LINKS */}
      <section className="py-16 bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-black text-[#142B49] mb-8">Explore Other Services & Pages</h2>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/" className="bg-gray-100 hover:bg-gray-200 text-[#142B49] font-bold px-5 py-2.5 rounded-xl text-sm transition">Home</Link>
            <Link to="/about-us/" className="bg-gray-100 hover:bg-gray-200 text-[#142B49] font-bold px-5 py-2.5 rounded-xl text-sm transition">About Us</Link>
            <Link to="/ambulance-services/" className="bg-gray-100 hover:bg-gray-200 text-[#142B49] font-bold px-5 py-2.5 rounded-xl text-sm transition">Ambulance Services</Link>
            <Link to="/omni-ambulance-service-nellore/" className="bg-gray-100 hover:bg-gray-200 text-[#142B49] font-bold px-5 py-2.5 rounded-xl text-sm transition">Omni Ambulance</Link>
            <Link to="/force-tempo-ambulance-service-nellore/" className="bg-gray-100 hover:bg-gray-200 text-[#142B49] font-bold px-5 py-2.5 rounded-xl text-sm transition">Force Tempo Ambulance</Link>
            <Link to="/freezer-box-ambulance-service-nellore/" className="bg-gray-100 hover:bg-gray-200 text-[#142B49] font-bold px-5 py-2.5 rounded-xl text-sm transition">Freezer Box Ambulance</Link>
            <Link to="/contact-us/" className="bg-gray-100 hover:bg-gray-200 text-[#142B49] font-bold px-5 py-2.5 rounded-xl text-sm transition">Contact Us</Link>
          </div>
        </div>
      </section>
    </div>
  );
};
