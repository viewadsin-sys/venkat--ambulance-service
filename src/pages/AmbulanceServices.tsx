import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, MessageSquare, CheckCircle2, Clock, MapPin, Ambulance, ArrowRight, ShieldCheck, FileText } from 'lucide-react';
import { FAQSection } from '../components/FAQSection';
import { CTASection } from '../components/CTASection';
import { openWhatsApp, sendEnquiryEmail } from '../utils/enquiry';
import '../styles/AmbulanceServices.css';

export const AmbulanceServices: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: 'Omni Ambulance',
    pickup: '',
    destination: '',
    date: '',
    requirements: ''
  });

  useEffect(() => {
    document.title = "Ambulance Services in Nellore | Venkat Ambulance Service";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', 'Explore ambulance and freezer box services from Venkat Ambulance Service in Nellore. Contact us for booking assistance across Andhra Pradesh. Call 6304935877.');
    }
    window.scrollTo(0, 0);
  }, []);

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const whatsappText = `Hello Venkat Ambulance Service,%0A%0AMy Name: ${encodeURIComponent(formData.name)}%0APhone: ${encodeURIComponent(formData.phone)}%0AService Required: ${encodeURIComponent(formData.service)}%0APickup Location: ${encodeURIComponent(formData.pickup)}%0ADestination: ${encodeURIComponent(formData.destination)}%0APreferred Date: ${encodeURIComponent(formData.date || 'Immediate')}%0ARequirements: ${encodeURIComponent(formData.requirements)}`;
    openWhatsApp(`https://wa.me/916304935877?text=${whatsappText}`);
    void sendEnquiryEmail({
      name: formData.name,
      phone: formData.phone,
      service: formData.service,
      pickup: formData.pickup,
      destination: formData.destination,
      date: formData.date,
      message: formData.requirements,
      source: 'Ambulance Services page'
    });
  };

  const ambulanceServicesFaqs = [
    {
      question: "Which ambulance services are available through Venkat Ambulance Service?",
      answer: "We offer Omni Ambulance Service, Eeco Ambulance Service, Force Tempo Ambulance Service, Freezer Box Ambulance Service, and standalone Freezer Box Services."
    },
    {
      question: "How can I book an ambulance in Nellore?",
      answer: "You can book or enquire about an ambulance by calling our 24/7 hotline at 6304935877, messaging us on WhatsApp, or submitting our website enquiry form."
    },
    {
      question: "What is the contact number for ambulance booking?",
      answer: "The direct contact number for ambulance booking and service enquiries is 6304935877, available 24/7."
    },
    {
      question: "Is booking assistance available 24/7?",
      answer: "Yes, Venkat Ambulance Service provides 24/7 booking assistance and enquiry support every day of the year."
    },
    {
      question: "Can I enquire about ambulance transportation outside Nellore?",
      answer: "Yes, you can enquire about ambulance transportation connecting Nellore to other cities and districts across Andhra Pradesh."
    },
    {
      question: "How can I enquire about freezer box services?",
      answer: "You can enquire about freezer box ambulance transport or standalone freezer box rentals by contacting our team via phone or WhatsApp."
    },
    {
      question: "How can I confirm vehicle availability?",
      answer: "You can instantly check vehicle availability by calling 6304935877 or sending a WhatsApp message with your route details."
    },
    {
      question: "What details should I provide when making a booking enquiry?",
      answer: "Please provide your full name, mobile number, required service, pickup location, destination, and preferred travel date."
    }
  ];

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#182230]">
      {/* Structured Data JSON-LD */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          "serviceType": "Ambulance Services",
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
          "description": "Ambulance Services in Nellore offering 24/7 Omni, Eeco, Force Tempo Ambulance and Freezer Box Services across Andhra Pradesh."
        })}
      </script>

      {/* SECTION 1: HERO */}
      <section className="ambulance-services-hero text-white py-20 lg:py-28 relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1587745416684-47953f16f02f?auto=format&fit=crop&w=1920&q=80"
            alt="Ambulance Services in Nellore"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#142B49] via-[#142B49]/90 to-transparent z-10"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <span className="bg-[#D92332] text-white px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider inline-block shadow">
                Our Services
              </span>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
                Ambulance Services in Nellore – <span className="text-[#D92332]">Venkat Ambulance Service</span>
              </h1>

              <p className="text-base sm:text-lg text-gray-200 leading-relaxed max-w-2xl">
                Looking for ambulance transportation or freezer box services in Nellore? Venkat Ambulance Service provides booking assistance for different ambulance vehicle options and freezer box service enquiries. Contact us to discuss your transportation requirements and enquire about availability across Nellore and Andhra Pradesh.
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
                  href="https://wa.me/916304935877?text=Hello%20Venkat%20Ambulance%20Service,%20I%20want%20to%20enquire%20about%20your%20ambulance%20services."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-3 bg-[#16834A] hover:bg-[#126b3b] text-white font-bold text-lg px-8 py-4 rounded-2xl shadow-xl transition transform hover:scale-105"
                >
                  <MessageSquare className="w-5 h-5" />
                  <span>WhatsApp Booking</span>
                </a>
                <a
                  href="#main-services-list"
                  className="inline-flex items-center justify-center gap-3 bg-white text-[#142B49] hover:bg-gray-100 font-bold text-lg px-8 py-4 rounded-2xl shadow-xl transition"
                >
                  <ArrowRight className="w-5 h-5 text-[#D92332]" />
                  <span>Explore Services</span>
                </a>
              </div>
            </div>

            {/* Hero Card */}
            <div className="lg:col-span-5">
              <div className="bg-white rounded-3xl p-6 sm:p-8 text-[#182230] shadow-2xl border border-gray-100">
                <div className="rounded-2xl overflow-hidden mb-6 shadow-md">
                  <img
                    src="https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=800&q=80"
                    alt="Ambulance Fleet"
                    className="w-full h-56 object-cover"
                  />
                </div>
                <h3 className="font-black text-lg text-[#142B49] mb-2">24/7 Service Directory</h3>
                <p className="text-sm text-gray-600 mb-6">
                  Omni, Eeco, Force Tempo, and Freezer Box services available for booking enquiries.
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

      {/* SECTION 2: INTRODUCTION */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <span className="text-[#D92332] font-bold text-xs sm:text-sm uppercase tracking-wider block">
              Vehicle Options
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#142B49] leading-tight">
              Explore Our Ambulance and Freezer Box Services
            </h2>
            <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
              Different transportation requirements may call for different vehicle arrangements. Venkat Ambulance Service helps customers in Nellore enquire about ambulance transportation and freezer box services.
            </p>
            <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
              Explore our available service categories below. Each service has a dedicated page explaining its booking enquiries, relevant requirements and contact options.
            </p>
            <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
              Contact our team to discuss vehicle suitability, service availability and booking arrangements.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 3: MAIN SERVICE CARDS */}
      <section id="main-services-list" className="py-16 sm:py-24 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#D92332] font-bold text-xs sm:text-sm uppercase tracking-wider block mb-2">
              Our Fleet & Mortuary Services
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#142B49] mb-4">
              Our Ambulance Services in Nellore
            </h2>
            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              Review our five professional service categories and visit their dedicated pages for detailed booking enquiries.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* CARD 1: OMNI AMBULANCE */}
            <div className="ambulance-service-card-hover bg-white rounded-3xl p-6 shadow-sm border border-gray-200 flex flex-col justify-between">
              <div>
                <div className="rounded-2xl overflow-hidden mb-4 h-48">
                  <img src="https://images.unsplash.com/photo-1587745416684-47953f16f02f?auto=format&fit=crop&w=800&q=80" alt="Omni Ambulance Service in Nellore" className="w-full h-full object-cover" />
                </div>
                <h3 className="text-xl font-bold text-[#142B49] mb-2">Omni Ambulance Service in Nellore</h3>
                <p className="text-xs text-gray-600 mb-6 leading-relaxed">
                  Looking for Omni ambulance transportation in Nellore? Contact Venkat Ambulance Service to enquire about booking arrangements, pickup details and vehicle availability.
                </p>
              </div>
              <Link
                to="/omni-ambulance-service-nellore/"
                className="inline-flex items-center justify-center gap-2 bg-[#142B49] hover:bg-[#1c395c] text-white font-bold py-3 px-6 rounded-xl text-xs transition"
              >
                <span>Explore Omni Ambulance</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* CARD 2: EECO AMBULANCE */}
            <div className="ambulance-service-card-hover bg-white rounded-3xl p-6 shadow-sm border border-gray-200 flex flex-col justify-between">
              <div>
                <div className="rounded-2xl overflow-hidden mb-4 h-48">
                  <img src="https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=800&q=80" alt="Eeco Ambulance Service in Nellore" className="w-full h-full object-cover" />
                </div>
                <h3 className="text-xl font-bold text-[#142B49] mb-2">Eeco Ambulance Service in Nellore</h3>
                <p className="text-xs text-gray-600 mb-6 leading-relaxed">
                  Enquire about Eeco ambulance transportation for local and outstation journeys. Contact our team to discuss your pickup location, destination and travel requirements.
                </p>
              </div>
              <Link
                to="/eeco-ambulance-service-nellore/"
                className="inline-flex items-center justify-center gap-2 bg-[#142B49] hover:bg-[#1c395c] text-white font-bold py-3 px-6 rounded-xl text-xs transition"
              >
                <span>Explore Eeco Ambulance</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* CARD 3: FORCE TEMPO AMBULANCE */}
            <div className="ambulance-service-card-hover bg-white rounded-3xl p-6 shadow-sm border border-gray-200 flex flex-col justify-between">
              <div>
                <div className="rounded-2xl overflow-hidden mb-4 h-48">
                  <img src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80" alt="Force Tempo Ambulance Service in Nellore" className="w-full h-full object-cover" />
                </div>
                <h3 className="text-xl font-bold text-[#142B49] mb-2">Force Tempo Ambulance Service in Nellore</h3>
                <p className="text-xs text-gray-600 mb-6 leading-relaxed">
                  Contact Venkat Ambulance Service for Force Tempo ambulance booking enquiries. Share your journey details and discuss vehicle suitability and availability.
                </p>
              </div>
              <Link
                to="/force-tempo-ambulance-service-nellore/"
                className="inline-flex items-center justify-center gap-2 bg-[#142B49] hover:bg-[#1c395c] text-white font-bold py-3 px-6 rounded-xl text-xs transition"
              >
                <span>Explore Force Tempo Ambulance</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* CARD 4: FREEZER BOX AMBULANCE */}
            <div className="ambulance-service-card-hover bg-white rounded-3xl p-6 shadow-sm border border-gray-200 flex flex-col justify-between">
              <div>
                <div className="rounded-2xl overflow-hidden mb-4 h-48">
                  <img src="https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=800&q=80" alt="Freezer Box Ambulance Service in Nellore" className="w-full h-full object-cover" />
                </div>
                <h3 className="text-xl font-bold text-[#142B49] mb-2">Freezer Box Ambulance Service in Nellore</h3>
                <p className="text-xs text-gray-600 mb-6 leading-relaxed">
                  Enquire about freezer box ambulance transportation arrangements in Nellore and across Andhra Pradesh. Contact our team for booking assistance.
                </p>
              </div>
              <Link
                to="/freezer-box-ambulance-service-nellore/"
                className="inline-flex items-center justify-center gap-2 bg-[#142B49] hover:bg-[#1c395c] text-white font-bold py-3 px-6 rounded-xl text-xs transition"
              >
                <span>Explore Freezer Box Ambulance</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* CARD 5: FREEZER BOX SERVICES */}
            <div className="ambulance-service-card-hover bg-white rounded-3xl p-6 shadow-sm border border-gray-200 flex flex-col justify-between lg:col-span-2 lg:max-w-md lg:mx-auto">
              <div>
                <div className="rounded-2xl overflow-hidden mb-4 h-48">
                  <img src="https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?auto=format&fit=crop&w=800&q=80" alt="Freezer Box Services in Nellore" className="w-full h-full object-cover" />
                </div>
                <h3 className="text-xl font-bold text-[#142B49] mb-2">Freezer Box Services in Nellore</h3>
                <p className="text-xs text-gray-600 mb-6 leading-relaxed">
                  Looking for freezer box service arrangements? Contact Venkat Ambulance Service to discuss your requirements, location and service availability.
                </p>
              </div>
              <Link
                to="/freezer-box-services-nellore/"
                className="inline-flex items-center justify-center gap-2 bg-[#142B49] hover:bg-[#1c395c] text-white font-bold py-3 px-6 rounded-xl text-xs transition"
              >
                <span>Explore Freezer Box Services</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: HOW TO CHOOSE A SERVICE */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#D92332] font-bold text-xs sm:text-sm uppercase tracking-wider block mb-2">
              Selection Guide
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#142B49] mb-4">
              Find the Right Transportation Option for Your Requirements
            </h2>
            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              Every transportation enquiry is different. Share the journey details and requirements with our team so we can discuss the available service options.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {[
              { step: '01', title: 'Identify Your Requirement', desc: 'Choose the ambulance or freezer box service you want to enquire about.' },
              { step: '02', title: 'Share Journey Details', desc: 'Provide pickup location, destination and preferred travel date.' },
              { step: '03', title: 'Confirm Availability', desc: 'Discuss suitable arrangements and confirm the booking with our team.' }
            ].map((item, idx) => (
              <div key={idx} className="bg-gray-50 p-8 rounded-3xl border border-gray-200">
                <span className="text-3xl font-black text-[#D92332] block mb-4">{item.step}</span>
                <h3 className="text-xl font-bold text-[#142B49] mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <a
              href="tel:+916304935877"
              className="inline-flex items-center gap-2 bg-[#D92332] hover:bg-[#b51c28] text-white font-bold text-lg px-8 py-4 rounded-2xl shadow-xl transition animate-pulse"
            >
              <Phone className="w-5 h-5" /> Talk to Our Team – 6304935877
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 5: SERVICE COVERAGE */}
      <section className="py-16 sm:py-24 bg-[#142B49] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl space-y-6">
          <span className="text-[#D92332] font-bold text-xs uppercase tracking-wider block">
            Service Coverage
          </span>
          <h2 className="text-3xl sm:text-4xl font-black">
            Ambulance Service Enquiries in Nellore and Andhra Pradesh
          </h2>
          <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
            Venkat Ambulance Service is based in Nellore and accepts enquiries for ambulance and freezer box services across Andhra Pradesh. Whether your requirement is within Nellore or involves travel to another destination, contact our team to discuss the pickup location, destination and availability.
          </p>
          <div className="pt-4">
            <a
              href="tel:+916304935877"
              className="inline-block bg-[#D92332] hover:bg-[#b51c28] text-white font-bold px-8 py-4 rounded-2xl shadow-xl transition"
            >
              Check Service Availability
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 6: WHY CONTACT VENKAT AMBULANCE SERVICE? */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#D92332] font-bold text-xs sm:text-sm uppercase tracking-wider block mb-2">
              Verified Commitments
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#142B49] mb-4">
              Booking Assistance You Can Access Easily
            </h2>
            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              We provide transparent, straightforward, and reliable assistance backed by verified business details:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: '24/7 Booking Assistance', desc: 'Always available around the clock to answer your urgent calls and enquiries.' },
              { title: 'Nellore-Based Service Enquiries', desc: 'Locally rooted in Nellore with prompt coordination for city neighborhoods.' },
              { title: 'Andhra Pradesh Coverage Enquiries', desc: 'Coordinating transit support across major cities and districts in AP.' },
              { title: 'Phone Booking Support', desc: 'Direct calling at 6304935877 for immediate verbal assistance.' },
              { title: 'WhatsApp Booking Facility', desc: 'Convenient chat support to share pickup and destination details easily.' },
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

      {/* SECTION 7: BOOKING PROCESS */}
      <section className="py-16 sm:py-24 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#D92332] font-bold text-xs sm:text-sm uppercase tracking-wider block mb-2">
              Simple Steps
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#142B49] mb-4">
              How to Enquire About Ambulance Services
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
            {[
              { step: 'Step 1', title: 'Explore Required Service', desc: 'Explore the required service.' },
              { step: 'Step 2', title: 'Contact Business', desc: 'Contact Venkat Ambulance Service.' },
              { step: 'Step 3', title: 'Share Details', desc: 'Share pickup and destination details.' },
              { step: 'Step 4', title: 'Confirm Arrangements', desc: 'Discuss availability and confirm booking arrangements.' }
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

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="tel:+916304935877"
              className="bg-[#D92332] hover:bg-[#b51c28] text-white font-bold px-8 py-4 rounded-2xl shadow-lg transition flex items-center gap-2"
            >
              <Phone className="w-5 h-5" /> Call Now – 6304935877
            </a>
            <a
              href="https://wa.me/916304935877?text=Hello%20Venkat%20Ambulance%20Service,%20I%20want%20to%20enquire%20about%20ambulance%20services."
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#16834A] hover:bg-[#126b3b] text-white font-bold px-8 py-4 rounded-2xl shadow-lg transition flex items-center gap-2"
            >
              <MessageSquare className="w-5 h-5" /> WhatsApp Booking
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 8: FREQUENTLY ASKED QUESTIONS */}
      <FAQSection 
        faqs={ambulanceServicesFaqs} 
        title="Frequently Asked Questions About Ambulance Services in Nellore" 
        subtitle="Original and honest answers regarding our ambulance transportation and freezer box service enquiries in Nellore and Andhra Pradesh." 
      />

      {/* SECTION 9: ENQUIRY FORM */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#F5F7FA] rounded-3xl p-6 sm:p-12 border border-gray-200 shadow-xl">
            <div className="text-center max-w-xl mx-auto mb-8">
              <span className="text-[#D92332] font-bold text-xs uppercase tracking-wider block mb-1">
                Website Enquiry
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-[#142B49]">
                Request Ambulance Service Information
              </h2>
              <p className="text-sm text-gray-600 mt-2">
                Fill in your details below and send your enquiry directly via WhatsApp to 6304935877.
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
                  <label className="block text-xs font-bold uppercase text-gray-700 mb-2">Pickup Location *</label>
                  <input
                    type="text"
                    name="pickup"
                    required
                    value={formData.pickup}
                    onChange={handleFormChange}
                    placeholder="Nellore area / Hospital"
                    className="w-full bg-white border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#D92332]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-700 mb-2">Destination *</label>
                  <input
                    type="text"
                    name="destination"
                    required
                    value={formData.destination}
                    onChange={handleFormChange}
                    placeholder="Hospital / City"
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

      {/* SECTION 10: FINAL CTA */}
      <CTASection 
        title="Looking for Ambulance Services in Nellore?" 
        description="Contact Venkat Ambulance Service for ambulance and freezer box service booking assistance. Share your requirements and discuss available arrangements across Nellore and Andhra Pradesh." 
      />
    </div>
  );
};
