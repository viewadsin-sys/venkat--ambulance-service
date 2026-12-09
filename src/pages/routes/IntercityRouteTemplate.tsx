import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, MessageSquare, CheckCircle2, Clock, MapPin, Ambulance, ArrowRight, ShieldCheck, FileText, ArrowLeftRight } from 'lucide-react';
import { FAQSection } from '../../components/FAQSection';
import { CTASection } from '../../components/CTASection';
import { servicesData } from '../../data/services';
import { intercityRoutesData, IntercityRouteData } from '../../data/intercityRoutes';
import { openWhatsApp, sendEnquiryEmail } from '../../utils/enquiry';

interface IntercityRouteTemplateProps {
  route: IntercityRouteData;
}

export const IntercityRouteTemplate: React.FC<IntercityRouteTemplateProps> = ({ route }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    pickupCity: route.fromCity,
    pickupLocation: '',
    destinationCity: route.toCity,
    destination: '',
    service: 'Omni Ambulance Service',
    date: '',
    time: '',
    requirements: ''
  });

  useEffect(() => {
    document.title = route.seoTitle;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', route.metaDescription);
    }
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', route.seoTitle);
    }
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) {
      ogDesc.setAttribute('content', route.metaDescription);
    }

    // Canonical URL for this route page
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = `${window.location.origin}/${route.urlSlug}/`;

    window.scrollTo(0, 0);
  }, [route]);

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const whatsappText = `Hello Venkat Ambulance Service,%0A%0AMy Name: ${encodeURIComponent(formData.name)}%0APhone: ${encodeURIComponent(formData.phone)}%0ARoute: ${encodeURIComponent(route.fromCity)} to ${encodeURIComponent(route.toCity)}%0AService Required: ${encodeURIComponent(formData.service)}%0APickup Address: ${encodeURIComponent(formData.pickupLocation)} (${formData.pickupCity})%0ADestination Address: ${encodeURIComponent(formData.destination)} (${formData.destinationCity})%0APreferred Date: ${encodeURIComponent(formData.date || 'Immediate')}%0APreferred Time: ${encodeURIComponent(formData.time || 'Anytime')}%0ARequirements: ${encodeURIComponent(formData.requirements)}%0A%0A(Booking enquiry for ${route.fromCity} to ${route.toCity} - Subject to availability confirmation)`;
    openWhatsApp(`https://wa.me/916304935877?text=${whatsappText}`);
    void sendEnquiryEmail({
      name: formData.name,
      phone: formData.phone,
      service: formData.service,
      pickup: `${formData.pickupLocation} (${formData.pickupCity})`,
      destination: `${formData.destination} (${formData.destinationCity})`,
      date: formData.date,
      time: formData.time,
      message: formData.requirements,
      route: `${route.fromCity} to ${route.toCity}`,
      source: `Intercity route page (${route.fromCity} to ${route.toCity})`
    });
  };

  const reverseRoute = intercityRoutesData.find(
    r => r.fromCity === route.toCity && r.toCity === route.fromCity
  );

  const relatedRoutes = intercityRoutesData
    .filter(r => r.urlSlug !== route.urlSlug && r.urlSlug !== reverseRoute?.urlSlug)
    .slice(0, 6);

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#182230] font-['Figtree',sans-serif]">
      {/* Structured Data JSON-LD */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          "serviceType": route.primaryKeyword,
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
          "areaServed": [route.fromCity, route.toCity],
          "description": route.metaDescription
        })}
      </script>

      {/* HERO SECTION */}
      <section className="bg-gradient-to-r from-[#142B49] via-[#1a385d] to-[#142B49] text-white py-20 lg:py-28 relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1587745416684-47953f16f02f?auto=format&fit=crop&w=1920&q=80"
            alt={route.primaryKeyword}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#142B49] via-[#142B49]/95 to-transparent z-10"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              {/* Route Indicator Badge */}
              <div className="inline-flex items-center gap-2 bg-[#D92332] text-white px-4 py-2 rounded-full text-xs font-black uppercase tracking-wider shadow-lg">
                <MapPin className="w-4 h-4" />
                <span>{route.fromCity}</span>
                <ArrowLeftRight className="w-4 h-4 mx-1" />
                <span>{route.toCity}</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
                {route.h1}
              </h1>

              <p className="text-base sm:text-lg text-gray-200 leading-relaxed max-w-2xl">
                {route.heroDescription}
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
                <a
                  href="tel:+916304935877"
                  className="inline-flex items-center justify-center gap-3 bg-[#D92332] hover:bg-[#b51c28] text-white font-black text-lg px-8 py-4 rounded-2xl shadow-xl transition transform hover:scale-105 animate-pulse"
                >
                  <Phone className="w-5 h-5" />
                  <span>Call 6304935877</span>
                </a>
                <a
                  href={`https://wa.me/916304935877?text=Hello%20Venkat%20Ambulance%20Service,%20I%20want%20to%20enquire%20about%20ambulance%20from%20${encodeURIComponent(route.fromCity)}%20to%20${encodeURIComponent(route.toCity)}.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-3 bg-[#16834A] hover:bg-[#126b3b] text-white font-bold text-lg px-8 py-4 rounded-2xl shadow-xl transition transform hover:scale-105"
                >
                  <MessageSquare className="w-5 h-5" />
                  <span>WhatsApp Booking</span>
                </a>
                <a
                  href="#route-enquiry-form"
                  className="inline-flex items-center justify-center gap-3 bg-white text-[#142B49] hover:bg-gray-100 font-bold text-lg px-8 py-4 rounded-2xl shadow-xl transition"
                >
                  <FileText className="w-5 h-5 text-[#D92332]" />
                  <span>Enquire Now</span>
                </a>
              </div>

              <div className="pt-2 text-xs text-gray-300 italic">
                * Note: Bookings and service arrangements are subject to vehicle and route availability confirmation.
              </div>
            </div>

            {/* Hero Quick Card */}
            <div className="lg:col-span-5">
              <div className="bg-white rounded-3xl p-6 sm:p-8 text-[#182230] shadow-2xl border border-gray-100">
                <div className="rounded-2xl overflow-hidden mb-6 shadow-md h-56">
                  <img
                    src="https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=800&q=80"
                    alt={`${route.fromCity} to ${route.toCity} Ambulance`}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex items-center justify-between mb-4 p-3 bg-gray-50 rounded-2xl border border-gray-100 text-sm font-bold text-[#142B49]">
                  <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4 text-[#D92332]" /> From: {route.fromCity}</span>
                  <ArrowRight className="w-4 h-4 text-gray-400" />
                  <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4 text-[#16834A]" /> To: {route.toCity}</span>
                </div>
                <a
                  href="tel:+916304935877"
                  className="w-full flex items-center justify-center gap-3 bg-[#D92332] hover:bg-[#b51c28] text-white font-black py-4 px-6 rounded-2xl shadow-lg transition text-base"
                >
                  <Phone className="w-5 h-5" /> Call 6304935877
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ROUTE INTRODUCTION */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <span className="text-[#D92332] font-bold text-xs sm:text-sm uppercase tracking-wider block">
              Dedicated Route Service
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#142B49] leading-tight">
              {route.sections[0].title}
            </h2>
            {route.sections[0].paragraphs.map((paragraph, index) => (
              <p key={index} className="text-base sm:text-lg text-gray-600 leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* ROUTE BOOKING INFORMATION */}
      <section className="py-16 sm:py-24 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="text-[#D92332] font-bold text-xs sm:text-sm uppercase tracking-wider block">
                Booking Guidance
              </span>
              <h2 className="text-3xl font-black text-[#142B49]">
                {route.sections[1].title}
              </h2>
              <p className="text-base text-gray-600 leading-relaxed">
                {route.sections[1].paragraphs[0]}
              </p>
              {route.sections[1].bullets && (
                <div className="space-y-3 pt-2">
                  {route.sections[1].bullets.map((item, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[#16834A] flex-shrink-0" />
                      <span className="text-sm font-semibold text-[#182230]">{item}</span>
                    </div>
                  ))}
                </div>
              )}
              {route.sections[1].paragraphs.slice(1).map((paragraph, index) => (
                <p key={index} className="text-base text-gray-600 leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>
            <div className="lg:col-span-6">
              <div className="bg-[#142B49] text-white p-8 rounded-3xl shadow-xl space-y-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-[#D92332] flex items-center justify-center">
                    <Ambulance className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">{route.fromCity} ⇄ {route.toCity} Helpline</h4>
                    <p className="text-xs text-gray-300">24/7 Booking Assistance</p>
                  </div>
                </div>
                <p className="text-sm text-gray-200 leading-relaxed">
                  Call our team directly for immediate assistance regarding vehicle availability and transit coordination between {route.fromCity} and {route.toCity}.
                </p>
                <a
                  href="tel:+916304935877"
                  className="w-full flex items-center justify-center gap-2 bg-[#D92332] hover:bg-[#b51c28] text-white font-bold py-3.5 px-6 rounded-xl transition shadow"
                >
                  <Phone className="w-4 h-4" /> Call 6304935877
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ADDITIONAL ROUTE SECTIONS */}
      {route.sections.length > 2 && (
        <section className="py-16 sm:py-24 bg-white">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            {route.sections.slice(2).map((section) => (
              <div key={section.title} className="space-y-4">
                <h2 className="text-3xl font-black text-[#142B49] leading-tight">
                  {section.title}
                </h2>
                {section.paragraphs.map((paragraph, index) => (
                  <p key={index} className="text-base text-gray-600 leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* AVAILABLE AMBULANCE OPTIONS */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#D92332] font-bold text-xs sm:text-sm uppercase tracking-wider block mb-2">
              Fleet Options
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#142B49] mb-4">
              Confirmed Ambulance Services for This Route
            </h2>
            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              Explore our confirmed service categories available for booking enquiries between {route.fromCity} and {route.toCity}:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicesData.map((service) => (
              <div key={service.id} className="bg-gray-50 rounded-3xl p-6 shadow-sm border border-gray-200 flex flex-col justify-between hover:shadow-md transition">
                <div>
                  <div className="rounded-2xl overflow-hidden mb-4 h-48">
                    <img src={service.image} alt={service.title} className="w-full h-full object-cover" />
                  </div>
                  <h3 className="text-xl font-bold text-[#142B49] mb-2">{service.title}</h3>
                  <p className="text-xs text-gray-600 mb-6 leading-relaxed">
                    {service.shortDesc} Available for enquiries on the {route.fromCity} to {route.toCity} route.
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

      {/* BOOKING PROCESS */}
      <section className="py-16 sm:py-24 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#D92332] font-bold text-xs sm:text-sm uppercase tracking-wider block mb-2">
              7-Step Process
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#142B49] mb-4">
              How to Book Your Journey
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { step: '01', title: 'Contact Us', desc: 'Call Venkat Ambulance Service at 6304935877 or WhatsApp.' },
              { step: '02', title: 'Share Pickup Address', desc: `Provide exact pickup location in ${route.fromCity}.` },
              { step: '03', title: 'Share Destination', desc: `Provide drop hospital or address in ${route.toCity}.` },
              { step: '04', title: 'Select Service', desc: 'Choose required ambulance type (Omni, Eeco, Force, Freezer Box).' },
              { step: '05', title: 'Share Date & Time', desc: 'Specify preferred travel date and time.' },
              { step: '06', title: 'Confirm Availability', desc: 'Verify vehicle availability and charges.' },
              { step: '07', title: 'Receive Confirmation', desc: 'Finalize booking and vehicle dispatch.' }
            ].map((item, idx) => (
              <div key={idx} className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm flex flex-col justify-between">
                <div>
                  <span className="text-xs font-black text-[#D92332] uppercase tracking-wider block mb-2">Step {item.step}</span>
                  <h3 className="text-base font-bold text-[#142B49] mb-1">{item.title}</h3>
                  <p className="text-xs text-gray-600">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CONTACT VENKAT AMBULANCE SERVICE */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#D92332] font-bold text-xs sm:text-sm uppercase tracking-wider block mb-2">
              Verified Commitments
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#142B49] mb-4">
              Why Contact Venkat Ambulance Service?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: 'Nellore-Based Headquarters', desc: 'Reliable coordination managed from our Nellore base.' },
              { title: '24/7 Booking Assistance', desc: 'Our helpline is active around the clock for service enquiries.' },
              { title: 'Call & WhatsApp Options', desc: 'Connect easily via phone call or instant WhatsApp messaging.' },
              { title: 'Multiple Ambulance Categories', desc: 'Omni, Eeco, Force Tempo, and Freezer Box options available.' },
              { title: 'Andhra Pradesh Coverage', desc: 'Accepting service enquiries connecting locations across AP.' },
              { title: 'Transparent Confirmation', desc: 'Clear confirmation of vehicle availability before travel.' }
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

      {/* FAQS */}
      <FAQSection 
        faqs={route.faqs} 
        title={`Frequently Asked Questions: ${route.fromCity} to ${route.toCity} Ambulance`} 
        subtitle={`Original and honest answers regarding ambulance and freezer box service enquiries for this route.`} 
      />

      {/* ENQUIRY FORM */}
      <section id="route-enquiry-form" className="py-16 sm:py-24 bg-[#F5F7FA]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl p-6 sm:p-12 border border-gray-200 shadow-xl">
            <div className="text-center max-w-xl mx-auto mb-8">
              <span className="text-[#D92332] font-bold text-xs uppercase tracking-wider block mb-1">
                Website Enquiry
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-[#142B49]">
                Enquire About {route.fromCity} to {route.toCity} Ambulance
              </h2>
              <p className="text-sm text-gray-600 mt-2">
                Fill out the form below and submit your enquiry to connect instantly over WhatsApp.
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
                  <label className="block text-xs font-bold uppercase text-gray-700 mb-2">Service Required *</label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleFormChange}
                    className="w-full bg-gray-50 border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#D92332]"
                  >
                    {servicesData.map(s => (
                      <option key={s.id} value={s.title}>{s.title}</option>
                    ))}
                    <option value="Other Enquiry">Other Enquiry</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-700 mb-2">Pickup City *</label>
                  <input
                    type="text"
                    name="pickupCity"
                    required
                    value={formData.pickupCity}
                    onChange={handleFormChange}
                    className="w-full bg-gray-50 border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#D92332]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-700 mb-2">Pickup Address ({route.fromCity}) *</label>
                  <input
                    type="text"
                    name="pickupLocation"
                    required
                    value={formData.pickupLocation}
                    onChange={handleFormChange}
                    placeholder={`Exact area / hospital in ${route.fromCity}`}
                    className="w-full bg-gray-50 border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#D92332]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-700 mb-2">Destination City *</label>
                  <input
                    type="text"
                    name="destinationCity"
                    required
                    value={formData.destinationCity}
                    onChange={handleFormChange}
                    className="w-full bg-gray-50 border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#D92332]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-700 mb-2">Destination Address ({route.toCity}) *</label>
                  <input
                    type="text"
                    name="destination"
                    required
                    value={formData.destination}
                    onChange={handleFormChange}
                    placeholder={`Exact hospital or address in ${route.toCity}`}
                    className="w-full bg-gray-50 border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#D92332]"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold uppercase text-gray-700 mb-2">Travel Date</label>
                    <input
                      type="text"
                      name="date"
                      value={formData.date}
                      onChange={handleFormChange}
                      placeholder="Immediate / Today"
                      className="w-full bg-gray-50 border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#D92332]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-gray-700 mb-2">Travel Time</label>
                    <input
                      type="text"
                      name="time"
                      value={formData.time}
                      onChange={handleFormChange}
                      placeholder="Anytime / Specific"
                      className="w-full bg-gray-50 border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#D92332]"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-gray-700 mb-2">Additional Information</label>
                <textarea
                  name="requirements"
                  rows={3}
                  value={formData.requirements}
                  onChange={handleFormChange}
                  placeholder="Provide any specific patient requirements or additional details..."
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

      {/* RELATED ROUTES */}
      <section className="py-16 bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          {reverseRoute && (
            <div>
              <h2 className="text-2xl font-black text-[#142B49] mb-4">Reverse Route</h2>
              <div className="flex justify-center">
                <Link 
                  to={`/${reverseRoute.urlSlug}/`} 
                  className="bg-[#D92332] hover:bg-[#b51c28] text-white font-bold px-6 py-3 rounded-2xl text-sm transition shadow-md inline-flex items-center gap-2"
                >
                  <ArrowLeftRight className="w-4 h-4" />
                  <span>Ambulance from {reverseRoute.fromCity} to {reverseRoute.toCity}</span>
                </Link>
              </div>
            </div>
          )}
          <div>
            <h2 className="text-2xl font-black text-[#142B49] mb-4">Other AP Intercity Routes</h2>
            <div className="flex flex-wrap justify-center gap-3">
              {relatedRoutes.map((r) => (
                <Link 
                  key={r.urlSlug} 
                  to={`/${r.urlSlug}/`} 
                  className="bg-gray-100 hover:bg-gray-200 text-[#142B49] font-bold px-4 py-2 rounded-xl text-xs transition"
                >
                  {r.fromCity} to {r.toCity}
                </Link>
              ))}
            </div>
          </div>
          <div className="pt-4">
            <Link to="/ambulance-service-locations/" className="text-[#D92332] font-bold text-sm hover:underline">
              ← View All Ambulance Service Locations Directory
            </Link>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <CTASection 
        title={route.ctaHeading} 
        description={route.ctaDescription} 
      />
    </div>
  );
};
