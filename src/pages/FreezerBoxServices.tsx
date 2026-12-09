import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, MessageSquare, CheckCircle2, Clock, MapPin, Ambulance, ArrowRight, ShieldCheck, FileText } from 'lucide-react';
import { FAQSection } from '../components/FAQSection';
import { CTASection } from '../components/CTASection';
import { openWhatsApp, sendEnquiryEmail } from '../utils/enquiry';
import '../styles/FreezerBoxServices.css';

export const FreezerBoxServices: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: 'Freezer Box Service',
    pickup: '',
    destination: '',
    date: '',
    requirements: ''
  });

  useEffect(() => {
    document.title = "Freezer Box Services in Nellore | Venkat Ambulance";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', 'Looking for Freezer Box Services in Nellore? Contact Venkat Ambulance Service for booking assistance and service enquiries across Nellore and Andhra Pradesh. Call 6304935877.');
    }
    window.scrollTo(0, 0);
  }, []);

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const whatsappText = `Hello Venkat Ambulance Service,%0A%0AMy Name: ${encodeURIComponent(formData.name)}%0APhone: ${encodeURIComponent(formData.phone)}%0ARequired Service: ${encodeURIComponent(formData.service)}%0APickup Location: ${encodeURIComponent(formData.pickup)}%0ADestination: ${encodeURIComponent(formData.destination || 'N/A')}%0APreferred Date: ${encodeURIComponent(formData.date || 'Immediate')}%0ARequirements: ${encodeURIComponent(formData.requirements)}`;
    openWhatsApp(`https://wa.me/916304935877?text=${whatsappText}`);
    void sendEnquiryEmail({
      name: formData.name,
      phone: formData.phone,
      service: formData.service,
      pickup: formData.pickup,
      destination: formData.destination,
      date: formData.date,
      message: formData.requirements,
      source: 'Freezer Box Services page'
    });
  };

  const freezerServiceFaqs = [
    {
      question: "How can I enquire about freezer box services in Nellore?",
      answer: "You can enquire about freezer box services by calling Venkat Ambulance Service at 6304935877, messaging us on WhatsApp, or submitting our website enquiry form."
    },
    {
      question: "What is the contact number for freezer box service?",
      answer: "The direct contact number for freezer box service enquiries and booking assistance is 6304935877, available 24/7."
    },
    {
      question: "Is freezer box booking assistance available 24/7?",
      answer: "Yes, Venkat Ambulance Service provides round-the-clock booking assistance and enquiry support for freezer box services."
    },
    {
      question: "Can I enquire about freezer box services outside Nellore?",
      answer: "Yes, you can enquire about freezer box services connecting Nellore to other locations and districts across Andhra Pradesh."
    },
    {
      question: "Can I enquire about freezer box transportation?",
      answer: "Yes, our team accepts enquiries regarding freezer box transportation arrangements, subject to availability."
    },
    {
      question: "How can I confirm freezer box availability?",
      answer: "You can instantly check availability by calling 6304935877 or sending a WhatsApp message with your location details."
    },
    {
      question: "What details should I provide when making an enquiry?",
      answer: "Please provide your full name, mobile number, required service, pickup location, destination (if applicable), and preferred date."
    },
    {
      question: "How can I enquire about freezer box service charges?",
      answer: "Charges depend on service requirements, location, and transit details. Contact our team at 6304935877 for transparent quotation and assistance."
    }
  ];

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#182230]">
      {/* Structured Data JSON-LD */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          "serviceType": "Freezer Box Services",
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
          "description": "Freezer Box Services in Nellore offering 24/7 respectful mortuary preservation and transportation booking assistance across Andhra Pradesh."
        })}
      </script>


      {/* SECTION 1 – HERO SECTION */}
      <section className="freezer-services-hero text-white py-20 lg:py-28 relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?auto=format&fit=crop&w=1920&q=80"
            alt="Freezer Box Services in Nellore"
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
                Freezer Box Services in Nellore – <span className="text-[#D92332]">24/7 Booking Assistance</span>
              </h1>

              <p className="text-base sm:text-lg text-gray-200 leading-relaxed max-w-2xl">
                During difficult times, families may need assistance arranging freezer box services. Venkat Ambulance Service provides booking assistance for freezer box service enquiries in Nellore and across Andhra Pradesh. Contact our team to discuss your requirements, location and service availability.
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
                  href="https://wa.me/916304935877?text=Hello%20Venkat%20Ambulance%20Service,%20I%20want%20to%20enquire%20about%20Freezer%20Box%20Services%20in%20Nellore."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-3 bg-[#16834A] hover:bg-[#126b3b] text-white font-bold text-lg px-8 py-4 rounded-2xl shadow-xl transition transform hover:scale-105"
                >
                  <MessageSquare className="w-5 h-5" />
                  <span>WhatsApp Now</span>
                </a>
                <a
                  href="#freezer-service-form"
                  className="inline-flex items-center justify-center gap-3 bg-white text-[#142B49] hover:bg-gray-100 font-bold text-lg px-8 py-4 rounded-2xl shadow-xl transition"
                >
                  <FileText className="w-5 h-5 text-[#D92332]" />
                  <span>Enquire Now</span>
                </a>
              </div>
            </div>

            {/* Hero Card */}
            <div className="lg:col-span-5">
              <div className="bg-white rounded-3xl p-6 sm:p-8 text-[#182230] shadow-2xl border border-gray-100">
                <div className="rounded-2xl overflow-hidden mb-6 shadow-md">
                  <img
                    src="https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?auto=format&fit=crop&w=800&q=80"
                    alt="Freezer Box Setup"
                    className="w-full h-56 object-cover"
                  />
                </div>
                <h3 className="font-black text-lg text-[#142B49] mb-2">Freezer Box Service Hotline</h3>
                <p className="text-sm text-gray-600 mb-6">
                  Available 24/7 for respectful freezer box preservation and transport enquiries in Nellore & AP.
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
              Respectful Support
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#142B49] leading-tight">
              Freezer Box Service in Nellore
            </h2>
            <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
              Venkat Ambulance Service helps families enquire about freezer box services in Nellore. We understand that arranging these services can be difficult for families, so our team provides a direct contact option to discuss requirements and booking arrangements.
            </p>
            <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
              Customers can contact us to enquire about service availability, transportation requirements and arrangements for their location.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 3 – ABOUT FREEZER BOX SERVICES */}
      <section className="py-16 sm:py-24 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="text-[#D92332] font-bold text-xs sm:text-sm uppercase tracking-wider block">
                Mortuary Preservation
              </span>
              <h2 className="text-3xl font-black text-[#142B49]">
                Understanding Freezer Box Services
              </h2>
              <p className="text-base text-gray-600 leading-relaxed">
                Freezer box services generally refer to mortuary cooling units and preservation arrangements utilized by families to maintain mortal remains respectfully at homes or designated venues before final rites.
              </p>
              <ul className="space-y-3 pt-2">
                <li className="flex items-start gap-3 text-sm text-gray-700">
                  <CheckCircle2 className="w-5 h-5 text-[#16834A] flex-shrink-0 mt-0.5" />
                  <span>What a freezer box service generally refers to</span>
                </li>
                <li className="flex items-start gap-3 text-sm text-gray-700">
                  <CheckCircle2 className="w-5 h-5 text-[#16834A] flex-shrink-0 mt-0.5" />
                  <span>Why families may require freezer box arrangements</span>
                </li>
                <li className="flex items-start gap-3 text-sm text-gray-700">
                  <CheckCircle2 className="w-5 h-5 text-[#16834A] flex-shrink-0 mt-0.5" />
                  <span>The importance of checking service availability promptly</span>
                </li>
                <li className="flex items-start gap-3 text-sm text-gray-700">
                  <CheckCircle2 className="w-5 h-5 text-[#16834A] flex-shrink-0 mt-0.5" />
                  <span>How to enquire about transportation or delivery arrangements</span>
                </li>
                <li className="flex items-start gap-3 text-sm text-gray-700">
                  <CheckCircle2 className="w-5 h-5 text-[#16834A] flex-shrink-0 mt-0.5" />
                  <span>What information customers should provide while booking</span>
                </li>
              </ul>
            </div>
            <div className="lg:col-span-6">
              <div className="rounded-3xl overflow-hidden shadow-2xl border border-gray-200">
                <img
                  src="https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=1000&q=80"
                  alt="Freezer Box Unit"
                  className="w-full h-[400px] object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4 – SERVICE ENQUIRY OPTIONS */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#D92332] font-bold text-xs sm:text-sm uppercase tracking-wider block mb-2">
              Service Options
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#142B49] mb-4">
              Freezer Box Service Enquiries for Different Requirements
            </h2>
            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              Explore our primary service enquiry categories tailored to your mortuary and transit needs:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: '1. Freezer Box Service Enquiries', desc: 'Explain how customers can contact the business to discuss freezer box requirements.' },
              { title: '2. Freezer Box Transportation', desc: 'Explain enquiries about transportation arrangements, subject to availability.' },
              { title: '3. Local Service Enquiries', desc: 'Allow customers to discuss requirements within Nellore city.' },
              { title: '4. Outstation Service Enquiries', desc: 'Allow customers to enquire about arrangements for other locations across Andhra Pradesh.' },
              { title: '5. Booking Assistance', desc: 'Explain how customers can call or WhatsApp to discuss availability and arrangements.' }
            ].map((item, idx) => (
              <div key={idx} className="freezer-service-card bg-gray-50 p-8 rounded-3xl border border-gray-200 flex flex-col justify-between">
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
              Verified Commitments
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#142B49] mb-4">
              Contact Venkat Ambulance Service for Freezer Box Enquiries
            </h2>
            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              We provide transparent, straightforward, and respectful assistance backed by verified business commitments:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: '24/7 Booking Assistance', desc: 'Always available around the clock to answer your urgent calls and enquiries.' },
              { title: 'Nellore Service Enquiries', desc: 'Locally rooted in Nellore with prompt coordination for city neighborhoods.' },
              { title: 'Andhra Pradesh Coverage Enquiries', desc: 'Coordinating transit support across major cities and districts in AP.' },
              { title: 'Direct Phone Contact', desc: 'Call 6304935877 anytime for immediate verbal assistance.' },
              { title: 'WhatsApp Booking Option', desc: 'Convenient chat support to share pickup and destination details easily.' },
              { title: 'Website Enquiry Form', desc: 'Online form submission for structured transit planning.' }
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
            Freezer Box Services in Nellore and Across Andhra Pradesh
          </h2>
          <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
            Customers can contact Venkat Ambulance Service for freezer box service enquiries from Nellore and other locations across Andhra Pradesh.
          </p>
          <div className="bg-white/10 p-6 rounded-2xl border border-white/20">
            <p className="text-base font-bold text-white mb-2">Share your location and requirements to discuss availability.</p>
            <a
              href="tel:+916304935877"
              className="inline-block bg-[#D92332] hover:bg-[#b51c28] text-white font-bold px-8 py-3.5 rounded-xl transition shadow-lg mt-2"
            >
              Call 6304935877 Now
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 7 – HOW TO ENQUIRE */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#D92332] font-bold text-xs sm:text-sm uppercase tracking-wider block mb-2">
              Enquiry Steps
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#142B49] mb-4">
              How to Enquire About Freezer Box Services
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
            {[
              { step: 'Step 1', title: 'Contact Business', desc: 'Contact Venkat Ambulance Service by phone or WhatsApp.' },
              { step: 'Step 2', title: 'Explain Requirements', desc: 'Explain your freezer box service requirements.' },
              { step: 'Step 3', title: 'Share Location', desc: 'Share your location and preferred arrangements.' },
              { step: 'Step 4', title: 'Confirm Availability', desc: 'Confirm service availability and booking details.' }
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
              href="https://wa.me/916304935877?text=Hello%20Venkat%20Ambulance%20Service,%20I%20want%20to%20enquire%20about%20Freezer%20Box%20Services."
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#16834A] hover:bg-[#126b3b] text-white font-bold px-8 py-4 rounded-2xl shadow-lg transition flex items-center gap-2"
            >
              <MessageSquare className="w-5 h-5" /> WhatsApp Now
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 8 – FREQUENTLY ASKED QUESTIONS */}
      <FAQSection 
        faqs={freezerServiceFaqs} 
        title="Frequently Asked Questions About Freezer Box Services in Nellore" 
        subtitle="Original and respectful answers regarding freezer box service enquiries in Nellore and Andhra Pradesh." 
      />

      {/* SECTION 9 – ENQUIRY FORM */}
      <section id="freezer-service-form" className="py-16 sm:py-24 bg-[#F5F7FA]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl p-6 sm:p-12 border border-gray-200 shadow-xl">
            <div className="text-center max-w-xl mx-auto mb-8">
              <span className="text-[#D92332] font-bold text-xs uppercase tracking-wider block mb-1">
                Website Enquiry
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-[#142B49]">
                Send Your Freezer Box Service Enquiry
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
                  <label className="block text-xs font-bold uppercase text-gray-700 mb-2">Required Service *</label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleFormChange}
                    className="w-full bg-gray-50 border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#D92332]"
                  >
                    <option value="Freezer Box Service">Freezer Box Service</option>
                    <option value="Freezer Box Transportation">Freezer Box Transportation</option>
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
                    placeholder="Nellore area / Address"
                    className="w-full bg-gray-50 border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#D92332]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-700 mb-2">Destination (if applicable)</label>
                  <input
                    type="text"
                    name="destination"
                    value={formData.destination}
                    onChange={handleFormChange}
                    placeholder="Destination Town / City"
                    className="w-full bg-gray-50 border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#D92332]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-700 mb-2">Preferred Date</label>
                  <input
                    type="text"
                    name="date"
                    value={formData.date}
                    onChange={handleFormChange}
                    placeholder="e.g. Immediate / Today"
                    className="w-full bg-gray-50 border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#D92332]"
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
                  className="w-full bg-gray-50 border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#D92332]"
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

      {/* SECTION 10 – FINAL CTA */}
      <CTASection 
        title="Need Freezer Box Services in Nellore?" 
        description="Contact Venkat Ambulance Service for freezer box service booking assistance. Share your requirements and location to discuss availability and arrangements." 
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
            <Link to="/contact-us/" className="bg-gray-100 hover:bg-gray-200 text-[#142B49] font-bold px-5 py-2.5 rounded-xl text-sm transition">Contact Us</Link>
          </div>
        </div>
      </section>
    </div>
  );
};
