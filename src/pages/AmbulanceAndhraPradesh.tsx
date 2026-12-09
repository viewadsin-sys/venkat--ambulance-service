import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, MessageSquare, CheckCircle2, Clock, MapPin, Ambulance, ArrowRight, ShieldCheck, FileText, Globe, HeartPulse, Building2 } from 'lucide-react';
import { FAQSection } from '../components/FAQSection';
import { CTASection } from '../components/CTASection';
import { servicesData } from '../data/services';
import { citiesData, citySlugToPath } from '../data/cities';
import { openWhatsApp, sendEnquiryEmail } from '../utils/enquiry';
import '../styles/AmbulanceAndhraPradesh.css';

export const AmbulanceAndhraPradesh: React.FC = () => {
  const [selectedCity, setSelectedCity] = useState('Nellore');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: 'Omni Ambulance',
    pickup: 'Nellore',
    destination: '',
    date: '',
    requirements: ''
  });

  useEffect(() => {
    document.title = "Ambulance Service in Andhra Pradesh | Venkat Ambulance";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', 'Looking for ambulance services in Andhra Pradesh? Contact Venkat Ambulance Service in Nellore for 24/7 ambulance and freezer box booking enquiries. Call 6304935877.');
    }
    window.scrollTo(0, 0);
  }, []);

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCitySelect = (city: string) => {
    setSelectedCity(city);
    setFormData(prev => ({ ...prev, pickup: city }));
    const formEl = document.getElementById('ap-enquiry-form-section');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const whatsappText = `Hello Venkat Ambulance Service,%0A%0AMy Name: ${encodeURIComponent(formData.name)}%0APhone: ${encodeURIComponent(formData.phone)}%0AService Required: ${encodeURIComponent(formData.service)}%0APickup City/Location: ${encodeURIComponent(formData.pickup)}%0ADestination: ${encodeURIComponent(formData.destination)}%0APreferred Date: ${encodeURIComponent(formData.date || 'Immediate')}%0ARequirements: ${encodeURIComponent(formData.requirements)}%0A%0A(Statewide AP Service Enquiry)`;
    openWhatsApp(`https://wa.me/916304935877?text=${whatsappText}`);
    void sendEnquiryEmail({
      name: formData.name,
      phone: formData.phone,
      service: formData.service,
      pickup: formData.pickup,
      destination: formData.destination,
      date: formData.date,
      message: formData.requirements,
      source: 'Andhra Pradesh coverage page'
    });
  };

  const apFaqs = [
    {
      question: "Does Venkat Ambulance Service accept enquiries across Andhra Pradesh?",
      answer: "Yes, Venkat Ambulance Service accepts service enquiries for patient shifting and freezer box transportation across all major districts and cities of Andhra Pradesh, coordinated from our Nellore headquarters."
    },
    {
      question: "Where is Venkat Ambulance Service based?",
      answer: "Our main base is located in Nellore, Andhra Pradesh, enabling rapid coordination for both local transits and long-distance inter-district journeys."
    },
    {
      question: "Which ambulance vehicle options can I enquire about for AP transit?",
      answer: "You can enquire about Omni Ambulance, Eeco Ambulance, Force Tempo Ambulance, Freezer Box Ambulance, and standalone Freezer Box Services for travel across Andhra Pradesh."
    },
    {
      question: "How can I book an ambulance for outstation travel in AP?",
      answer: "You can contact our 24/7 hotline at 6304935877 by phone call or WhatsApp to discuss your pickup city, destination hospital, and travel date."
    },
    {
      question: "Can I enquire about transportation between different Andhra Pradesh cities?",
      answer: "Yes, we coordinate inter-city patient transfers and mortuary transport connected with major medical hubs in Vijayawada, Guntur, Tirupati, Visakhapatnam, and Nellore."
    },
    {
      question: "Is statewide booking assistance available 24/7?",
      answer: "Yes, our emergency booking helpline is operational 24 hours a day, 7 days a week, 365 days a year."
    },
    {
      question: "How can I check vehicle availability for my specific AP district?",
      answer: "You can call 6304935877 directly or select your city from our coverage grid below to instantly pre-fill your enquiry."
    },
    {
      question: "What is the direct contact number for statewide enquiries?",
      answer: "You can reach Venkat Ambulance Service anytime at 6304935877 via phone call or WhatsApp."
    }
  ];

  const apCities = [
    { name: 'Nellore', region: 'HQ / Potti Sriramulu Nellore', desc: 'Main headquarters with round-the-clock emergency dispatch.' },
    { name: 'Tirupati', region: 'Chittoor District / Rayalaseema', desc: 'Frequent patient transfers to major medical institutes.' },
    { name: 'Vijayawada', region: 'Krishna District / Central AP', desc: 'Inter-district transit connection to top hospitals.' },
    { name: 'Guntur', region: 'Guntur District', desc: 'Emergency shifting and outstation hospital runs.' },
    { name: 'Visakhapatnam', region: 'North Coastal AP', desc: 'Long-distance patient transfer coordination.' },
    { name: 'Kurnool', region: 'Rayalaseema Region', desc: 'Reliable highway transit and patient shifting.' },
    { name: 'Kadapa', region: 'YSR District', desc: 'Prompt regional ambulance booking support.' },
    { name: 'Ongole', region: 'Prakasam District', desc: 'Midway patient transfer and emergency transit.' },
    { name: 'Chittoor', region: 'Rayalaseema Border', desc: 'Cross-district coordination and hospital runs.' },
    { name: 'Rajahmundry', region: 'Godavari Region', desc: 'Long-distance mortuary and patient transit enquiries.' }
  ];

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#182230]">
      {/* Structured Data JSON-LD */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          "serviceType": "Ambulance Service in Andhra Pradesh",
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
          "areaServed": "Andhra Pradesh",
          "description": "24/7 Ambulance Service in Andhra Pradesh offering patient transportation and freezer box service enquiries coordinated from Nellore."
        })}
      </script>

      {/* HERO SECTION */}
      <section className="ap-hero-gradient text-white py-20 lg:py-28 relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1587745416684-47953f16f02f?auto=format&fit=crop&w=1920&q=80"
            alt="Ambulance Service in Andhra Pradesh"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#142B49] via-[#142B49]/95 to-transparent z-10"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 bg-[#D92332] text-white px-4 py-2 rounded-full text-xs sm:text-sm font-extrabold uppercase tracking-wider shadow-lg pulse-emergency">
                <Globe className="w-4 h-4" /> Statewide Andhra Pradesh Coverage
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
                Ambulance Service in <span className="text-[#D92332]">Andhra Pradesh</span> – 24/7 Dispatch
              </h1>

              <p className="text-base sm:text-lg text-gray-200 leading-relaxed max-w-2xl">
                Venkat Ambulance Service coordinates 24/7 emergency ambulance transportation and freezer box services across Nellore and all major districts of Andhra Pradesh. Whether you need local patient shifting or long-distance outstation transit, our team is ready to assist.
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
                  href="https://wa.me/916304935877?text=Hello%20Venkat%20Ambulance%20Service,%20I%20need%20urgent%20ambulance%20booking%20assistance%20in%20Andhra%20Pradesh."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-3 bg-[#16834A] hover:bg-[#126b3b] text-white font-bold text-lg px-8 py-4 rounded-2xl shadow-xl transition transform hover:scale-105"
                >
                  <MessageSquare className="w-5 h-5" />
                  <span>WhatsApp Booking</span>
                </a>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-gray-700/60">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-red-500/20 text-[#D92332] flex items-center justify-center font-bold">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="block font-black text-white text-base">24/7</span>
                    <span className="text-xs text-gray-300">Helpline</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold">
                    <Building2 className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="block font-black text-white text-base">All AP</span>
                    <span className="text-xs text-gray-300">Districts</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-green-500/20 text-[#16834A] flex items-center justify-center font-bold">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="block font-black text-white text-base">Nellore</span>
                    <span className="text-xs text-gray-300">HQ Base</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick District Selector Card */}
            <div className="lg:col-span-5">
              <div className="bg-white rounded-3xl p-6 sm:p-8 text-[#182230] shadow-2xl border border-gray-100">
                <h3 className="text-xl font-black text-[#142B49] mb-2 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-[#D92332]" /> Select Your AP City / District
                </h3>
                <p className="text-xs text-gray-500 mb-6">
                  Click your city below to instantly set your pickup location in our enquiry form.
                </p>
                <div className="grid grid-cols-2 gap-2.5 max-h-64 overflow-y-auto pr-1">
                  {apCities.map((city, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleCitySelect(city.name)}
                      className={`p-3 rounded-xl text-left text-xs font-bold transition border ${
                        selectedCity === city.name
                          ? 'bg-[#142B49] text-white border-[#142B49] shadow'
                          : 'bg-gray-50 text-[#182230] border-gray-200 hover:bg-red-50 hover:border-[#D92332]'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span>{city.name}</span>
                        <ArrowRight className="w-3 h-3 opacity-60" />
                      </div>
                    </button>
                  ))}
                </div>
                <div className="mt-6 pt-4 border-t border-gray-100 text-center">
                  <a
                    href="tel:+916304935877"
                    className="inline-flex items-center justify-center gap-2 text-sm font-bold text-[#D92332] hover:underline"
                  >
                    <Phone className="w-4 h-4" /> Need immediate AP dispatch? Call 6304935877
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION SECTION */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <span className="text-[#D92332] font-bold text-xs sm:text-sm uppercase tracking-wider block">
              Statewide Connectivity
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#142B49] leading-tight">
              Ambulance Transportation Enquiries Across Andhra Pradesh
            </h2>
            <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
              Arranging transportation for a patient or organizing mortuary freezer box services across districts requires dependable coordination. Venkat Ambulance Service provides a dedicated 24/7 contact point for transportation enquiries originating from Nellore and connecting to all major cities and towns in Andhra Pradesh.
            </p>
            <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
              Whether you are transferring a patient from Tirupati to Nellore, Vijayawada to Guntur, or need long-distance transit across AP, our team is ready to discuss vehicle availability, route details, and booking arrangements.
            </p>
          </div>
        </div>
      </section>

      {/* FLEET & SERVICES GRID */}
      <section className="py-16 sm:py-24 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#D92332] font-bold text-xs sm:text-sm uppercase tracking-wider block mb-2">
              Our Fleet
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#142B49] mb-4">
              Ambulance & Freezer Box Services in Andhra Pradesh
            </h2>
            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              Explore our specialized vehicle categories available for booking enquiries across the state:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicesData.map((service) => (
              <div key={service.id} className="ap-card-hover bg-white rounded-3xl p-6 shadow-sm border border-gray-200 flex flex-col justify-between">
                <div>
                  <div className="rounded-2xl overflow-hidden mb-4 h-48">
                    <img src={service.image} alt={service.title} className="w-full h-full object-cover" />
                  </div>
                  <h3 className="text-xl font-bold text-[#142B49] mb-2">{service.title}</h3>
                  <p className="text-xs text-gray-600 mb-6 leading-relaxed">
                    {service.shortDesc} Available for statewide enquiries connecting Nellore and Andhra Pradesh.
                  </p>
                </div>
                <Link
                  to={`/${service.slug}/`}
                  className="inline-flex items-center justify-center gap-2 bg-[#142B49] hover:bg-[#1c395c] text-white font-bold py-3 px-6 rounded-xl text-xs transition"
                >
                  <span>View Details</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NELLORE HQ BASE SECTION */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="text-[#D92332] font-bold text-xs sm:text-sm uppercase tracking-wider block">
                Headquarters
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-[#142B49]">
                Contact Venkat Ambulance Service in Nellore
              </h2>
              <p className="text-base text-gray-600 leading-relaxed">
                Venkat Ambulance Service is headquartered in Nellore, Andhra Pradesh. Our central base allows us to mobilize vehicle dispatch swiftly across local neighborhoods and major state highways connecting to all AP districts.
              </p>
              <p className="text-base text-gray-600 leading-relaxed">
                Whether your journey originates in Nellore or requires outstation pickup from another AP city, call our 24/7 hotline to discuss your precise route and vehicle requirements.
              </p>
              <div className="pt-2">
                <a
                  href="tel:+916304935877"
                  className="inline-flex items-center gap-2 bg-[#D92332] hover:bg-[#b51c28] text-white font-bold px-8 py-4 rounded-2xl shadow-xl transition"
                >
                  <Phone className="w-5 h-5" /> Call 6304935877 Now
                </a>
              </div>
            </div>
            <div className="lg:col-span-6">
              <div className="rounded-3xl overflow-hidden shadow-2xl border border-gray-200">
                <img
                  src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1000&q=80"
                  alt="Nellore Ambulance Base"
                  className="w-full h-[400px] object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE AP DISTRICTS COVERAGE HUB */}
      <section className="py-16 sm:py-24 bg-[#142B49] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#D92332] font-bold text-xs uppercase tracking-wider block mb-2">
              Coverage Hub
            </span>
            <h2 className="text-3xl sm:text-4xl font-black mb-4">
              Enquire About Ambulance Services Across Andhra Pradesh
            </h2>
            <p className="text-base text-gray-300 leading-relaxed">
              We accept service enquiries for locations across Andhra Pradesh. Click any region below to instantly select it as your pickup location in our enquiry form:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {apCities.map((city, idx) => (
              <div key={idx} className="bg-white/10 border border-white/20 p-6 rounded-3xl backdrop-blur-sm flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-black text-white flex items-center gap-2">
                      <MapPin className="w-5 h-5 text-[#D92332]" /> {city.name}
                    </h3>
                    <span className="text-xs bg-red-500/20 text-red-300 px-2.5 py-1 rounded-full font-bold">AP</span>
                  </div>
                  <p className="text-xs text-gray-300 font-semibold mb-2">{city.region}</p>
                  <p className="text-xs text-gray-400">{city.desc}</p>
                </div>
                <Link
                  to={citySlugToPath(
                    citiesData.find((c) => c.name === city.name)?.slug ?? city.name.toLowerCase()
                  )}
                  className="w-full bg-[#D92332] hover:bg-[#b51c28] text-white font-bold py-2.5 px-4 rounded-xl text-xs transition shadow flex items-center justify-center gap-1.5"
                >
                  <span>Ambulance in {city.name}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>

          <div className="bg-white/5 border border-white/10 p-6 rounded-2xl text-center max-w-3xl mx-auto">
            <p className="text-xs sm:text-sm text-gray-300 italic leading-relaxed">
              <strong>Note:</strong> Vehicle availability and transportation arrangements must be confirmed with Venkat Ambulance Service for each pickup and destination.
            </p>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#D92332] font-bold text-xs sm:text-sm uppercase tracking-wider block mb-2">
              Why Venkat Ambulance
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#142B49] mb-4">
              Booking Assistance for Your Transportation Requirements
            </h2>
            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              We provide transparent, straightforward, and reliable assistance backed by verified business details:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: '24/7 Booking Assistance', desc: 'Always available around the clock to answer your urgent calls and enquiries.' },
              { title: 'Based in Nellore', desc: 'Headquartered in Nellore with statewide coordination across Andhra Pradesh.' },
              { title: 'Andhra Pradesh Service Enquiries', desc: 'Accepting transportation enquiries connecting major districts and cities.' },
              { title: 'Phone Booking Support', desc: 'Direct calling at 6304935877 for immediate verbal assistance.' },
              { title: 'WhatsApp Booking Option', desc: 'Convenient chat support to share pickup and destination details easily.' },
              { title: 'Website Enquiry Form', desc: 'Online form submission for structured transit planning.' }
            ].map((item, idx) => (
              <div key={idx} className="bg-gray-50 p-8 rounded-3xl border border-gray-200 shadow-sm">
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

      {/* HOW TO BOOK */}
      <section className="py-16 sm:py-24 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#D92332] font-bold text-xs sm:text-sm uppercase tracking-wider block mb-2">
              Simple Process
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#142B49] mb-4">
              Simple Steps to Enquire About Ambulance Services
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
            {[
              { step: 'Step 1', title: 'Select Service', desc: 'Select your required service.' },
              { step: 'Step 2', title: 'Contact Us', desc: 'Contact us by phone or WhatsApp.' },
              { step: 'Step 3', title: 'Share Details', desc: 'Share pickup and destination details.' },
              { step: 'Step 4', title: 'Confirm Arrangements', desc: 'Discuss vehicle availability and confirm arrangements.' }
            ].map((item, idx) => (
              <div key={idx} className="bg-white p-8 rounded-3xl border border-gray-200 flex flex-col justify-between shadow-sm">
                <div>
                  <span className="text-xs font-black text-[#D92332] uppercase tracking-wider block mb-2">{item.step}</span>
                  <h3 className="text-lg font-bold text-[#142B49] mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-600">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <a
              href="tel:+916304935877"
              className="inline-flex items-center gap-2 bg-[#D92332] hover:bg-[#b51c28] text-white font-bold text-lg px-8 py-4 rounded-2xl shadow-xl transition animate-pulse"
            >
              <Phone className="w-5 h-5" /> Contact Venkat Ambulance Service
            </a>
          </div>
        </div>
      </section>

      {/* FAQS */}
      <FAQSection 
        faqs={apFaqs} 
        title="Frequently Asked Questions About Ambulance Services in Andhra Pradesh" 
        subtitle="Original and honest answers regarding state-level service enquiries, vehicle options, and booking assistance." 
      />

      {/* ENQUIRY FORM SECTION */}
      <section id="ap-enquiry-form-section" className="py-16 sm:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#F5F7FA] rounded-3xl p-6 sm:p-12 border border-gray-200 shadow-xl">
            <div className="text-center max-w-xl mx-auto mb-8">
              <span className="text-[#D92332] font-bold text-xs uppercase tracking-wider block mb-1">
                Statewide Enquiry
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-[#142B49]">
                Enquire About Ambulance Services in Andhra Pradesh
              </h2>
              <p className="text-sm text-gray-600 mt-2">
                Fill in your details below and send your enquiry directly via WhatsApp to 6304935877. (Please press Send in WhatsApp to submit your enquiry.)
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
                    className="w-full bg-white border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#D92332]"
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
                    className="w-full bg-white border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#D92332]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-700 mb-2">Service Required *</label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleFormChange}
                    className="w-full bg-white border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#D92332]"
                  >
                    <option value="Omni Ambulance">Omni Ambulance</option>
                    <option value="Eeco Ambulance">Eeco Ambulance</option>
                    <option value="Force Tempo Ambulance">Force Tempo Ambulance</option>
                    <option value="Freezer Box Ambulance">Freezer Box Ambulance</option>
                    <option value="Freezer Box Services">Freezer Box Services</option>
                    <option value="Other Enquiry">Other Enquiry</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-700 mb-2">Pickup City / Location *</label>
                  <input
                    type="text"
                    name="pickup"
                    required
                    value={formData.pickup}
                    onChange={handleFormChange}
                    placeholder="City or Location in AP (e.g. Nellore, Tirupati)"
                    className="w-full bg-white border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#D92332]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-700 mb-2">Destination City / Location *</label>
                  <input
                    type="text"
                    name="destination"
                    required
                    value={formData.destination}
                    onChange={handleFormChange}
                    placeholder="Destination City or Hospital"
                    className="w-full bg-white border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#D92332]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-700 mb-2">Preferred Travel Date</label>
                  <input
                    type="text"
                    name="date"
                    value={formData.date}
                    onChange={handleFormChange}
                    placeholder="e.g. Immediate / Today"
                    className="w-full bg-white border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#D92332]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-gray-700 mb-2">Additional Requirements</label>
                <textarea
                  name="requirements"
                  rows={3}
                  value={formData.requirements}
                  onChange={handleFormChange}
                  placeholder="Provide any additional details or specific requirements..."
                  className="w-full bg-white border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#D92332]"
                ></textarea>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full bg-[#16834A] hover:bg-[#126b3b] text-white font-bold py-4 px-6 rounded-2xl shadow-lg transition flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-5 h-5" /> Send Enquiry on WhatsApp
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <CTASection 
        title="Looking for Ambulance Service in Andhra Pradesh?" 
        description="Contact Venkat Ambulance Service in Nellore for ambulance and freezer box service enquiries. Share your location and requirements to discuss availability and booking arrangements." 
      />

      {/* INTERNAL LINKS */}
      <section className="py-16 bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-black text-[#142B49] mb-8">Explore Other Services & Pages</h2>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/" className="bg-gray-100 hover:bg-gray-200 text-[#142B49] font-bold px-5 py-2.5 rounded-xl text-sm transition">Home</Link>
            <Link to="/about-us/" className="bg-gray-100 hover:bg-gray-200 text-[#142B49] font-bold px-5 py-2.5 rounded-xl text-sm transition">About Us</Link>
            <Link to="/ambulance-services/" className="bg-gray-100 hover:bg-gray-200 text-[#142B49] font-bold px-5 py-2.5 rounded-xl text-sm transition">Ambulance Services</Link>
            <Link to="/omni-ambulance-service-nellore/" className="bg-gray-100 hover:bg-gray-200 text-[#142B49] font-bold px-5 py-2.5 rounded-xl text-sm transition">Omni Ambulance</Link>
            <Link to="/eeco-ambulance-service-nellore/" className="bg-gray-100 hover:bg-gray-200 text-[#142B49] font-bold px-5 py-2.5 rounded-xl text-sm transition">Eeco Ambulance</Link>
            <Link to="/force-tempo-ambulance-service-nellore/" className="bg-gray-100 hover:bg-gray-200 text-[#142B49] font-bold px-5 py-2.5 rounded-xl text-sm transition">Force Tempo Ambulance</Link>
            <Link to="/freezer-box-ambulance-service-nellore/" className="bg-gray-100 hover:bg-gray-200 text-[#142B49] font-bold px-5 py-2.5 rounded-xl text-sm transition">Freezer Box Ambulance</Link>
            <Link to="/freezer-box-services-nellore/" className="bg-gray-100 hover:bg-gray-200 text-[#142B49] font-bold px-5 py-2.5 rounded-xl text-sm transition">Freezer Box Services</Link>
            <Link to="/contact-us/" className="bg-gray-100 hover:bg-gray-200 text-[#142B49] font-bold px-5 py-2.5 rounded-xl text-sm transition">Contact Us</Link>
          </div>
        </div>
      </section>
    </div>
  );
};
