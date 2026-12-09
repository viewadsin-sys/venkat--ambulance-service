import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, MessageSquare, MapPin, ArrowRight, ShieldCheck, Clock, Ambulance, CheckCircle2, FileText, ArrowLeftRight } from 'lucide-react';
import { servicesData } from '../data/services';
import { openWhatsApp, sendEnquiryEmail } from '../utils/enquiry';
import { FAQSection } from '../components/FAQSection';
import { CTASection } from '../components/CTASection';

export const Locations: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    pickupCity: 'Nellore',
    pickupLocation: '',
    destinationCity: 'Tirupati',
    destination: '',
    service: 'Omni Ambulance Service',
    date: '',
    time: '',
    requirements: ''
  });

  useEffect(() => {
    document.title = "Ambulance Service Locations from Nellore | Venkat Ambulance";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', 'Explore ambulance booking enquiry locations from Nellore to Tirupati, Vijayawada, Guntur, Visakhapatnam, Kurnool, Kadapa, Ongole, Chittoor, Rajahmundry and Hyderabad. Call 6304935877.');
    }
    window.scrollTo(0, 0);
  }, []);

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const whatsappText = `Hello Venkat Ambulance Service,%0A%0AMy Name: ${encodeURIComponent(formData.name)}%0APhone: ${encodeURIComponent(formData.phone)}%0ARoute: Nellore to ${encodeURIComponent(formData.destinationCity)}%0AService Required: ${encodeURIComponent(formData.service)}%0APickup Address: ${encodeURIComponent(formData.pickupLocation)} (Nellore)%0ADestination Address: ${encodeURIComponent(formData.destination)} (${formData.destinationCity})%0APreferred Date: ${encodeURIComponent(formData.date || 'Immediate')}%0APreferred Time: ${encodeURIComponent(formData.time || 'Anytime')}%0ARequirements: ${encodeURIComponent(formData.requirements)}%0A%0A(Booking enquiry - Subject to availability confirmation)`;
    openWhatsApp(`https://wa.me/916304935877?text=${whatsappText}`);
    void sendEnquiryEmail({
      name: formData.name,
      phone: formData.phone,
      service: formData.service,
      pickup: formData.pickupLocation,
      destination: `${formData.destination} (${formData.destinationCity})`,
      date: formData.date,
      time: formData.time,
      message: formData.requirements,
      route: `Nellore to ${formData.destinationCity}`,
      source: 'Locations directory page'
    });
  };

  const destinationCards = [
    { city: 'Tirupati', link: '/ambulance-from-nellore-to-tirupati/', desc: 'Spiritual and healthcare hub in Rayalaseema region.' },
    { city: 'Vijayawada', link: '/ambulance-from-nellore-to-vijayawada/', desc: 'Major commercial and medical center along Krishna river.' },
    { city: 'Guntur', link: '/ambulance-from-nellore-to-guntur/', desc: 'Renowned for GGH, NRI Hospital and healthcare facilities.' },
    { city: 'Visakhapatnam', link: '/ambulance-from-nellore-to-visakhapatnam/', desc: 'Coastal industrial and advanced healthcare hub.' },
    { city: 'Kurnool', link: '/ambulance-from-nellore-to-kurnool/', desc: 'Key medical center in Rayalaseema districts.' },
    { city: 'Kadapa', link: '/ambulance-from-nellore-to-kadapa/', desc: 'Serving RIMS and healthcare institutions in YSR district.' },
    { city: 'Ongole', link: '/ambulance-from-nellore-to-ongole/', desc: 'Growing urban medical center in Prakasam district.' },
    { city: 'Chittoor', link: '/ambulance-from-nellore-to-chittoor/', desc: 'District headquarters near state border.' },
    { city: 'Rajahmundry', link: '/ambulance-from-nellore-to-rajahmundry/', desc: 'Cultural and medical hub in Godavari districts.' },
    { city: 'Hyderabad', link: '/ambulance-from-nellore-to-hyderabad/', desc: 'Major multi-state medical destination for advanced care.' }
  ];

  const reverseRoutes = [
    { name: 'Tirupati to Nellore', link: '/ambulance-from-tirupati-to-nellore/' },
    { name: 'Vijayawada to Nellore', link: '/ambulance-from-vijayawada-to-nellore/' },
    { name: 'Guntur to Nellore', link: '/ambulance-from-guntur-to-nellore/' },
    { name: 'Visakhapatnam to Nellore', link: '/ambulance-from-visakhapatnam-to-nellore/' },
    { name: 'Kurnool to Nellore', link: '/ambulance-from-kurnool-to-nellore/' },
    { name: 'Kadapa to Nellore', link: '/ambulance-from-kadapa-to-nellore/' },
    { name: 'Ongole to Nellore', link: '/ambulance-from-ongole-to-nellore/' },
    { name: 'Chittoor to Nellore', link: '/ambulance-from-chittoor-to-nellore/' },
    { name: 'Rajahmundry to Nellore', link: '/ambulance-from-rajahmundry-to-nellore/' },
    { name: 'Hyderabad to Nellore', link: '/ambulance-from-hyderabad-to-nellore/' }
  ];

  const locationFaqs = [
    { question: 'Which locations can I enquire about from Nellore?', answer: 'You can enquire about ambulance transportation from Nellore to Tirupati, Vijayawada, Guntur, Visakhapatnam, Kurnool, Kadapa, Ongole, Chittoor, Rajahmundry, and Hyderabad.' },
    { question: 'Can I enquire about ambulance transportation from Nellore to Hyderabad?', answer: 'Yes, we coordinate long-distance patient shifting and freezer box transportation enquiries from Nellore to Hyderabad.' },
    { question: 'Can I book an ambulance from Nellore to Tirupati?', answer: 'Yes, we coordinate dedicated booking enquiries connecting Nellore headquarters and Tirupati.' },
    { question: 'Can I enquire about ambulance transportation to Vijayawada?', answer: 'Yes, outstation patient transfer enquiries to Vijayawada are supported 24/7.' },
    { question: 'Which ambulance services can I request?', answer: 'You can request Omni Ambulance, Eeco Ambulance, Force Tempo Ambulance, and Freezer Box Ambulance services.' },
    { question: 'How do I confirm ambulance availability?', answer: 'Contact our 24/7 helpline at 6304935877 or WhatsApp to verify vehicle availability for your specific route.' },
    { question: 'Can I request freezer box ambulance services?', answer: 'Yes, mortuary freezer box ambulance transport and standalone rental enquiries are available.' },
    { question: 'How can I book an ambulance?', answer: 'You can book by calling 6304935877, messaging on WhatsApp, or submitting our online enquiry form.' },
    { question: 'Can I enquire about transportation from other cities to Nellore?', answer: 'Yes, we maintain reverse route enquiry pages for journeys originating from major cities back to Nellore.' },
    { question: 'Is booking assistance available 24/7?', answer: 'Yes, our booking helpline is operational 24 hours a day, 7 days a week.' }
  ];

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#182230] font-['Figtree',sans-serif]">
      {/* Structured Data JSON-LD */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          "serviceType": "Ambulance Service Locations from Nellore",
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
          "areaServed": "Andhra Pradesh & Telangana",
          "description": "Explore ambulance booking enquiry locations from Nellore to Tirupati, Vijayawada, Guntur, Visakhapatnam, Kurnool, Kadapa, Ongole, Chittoor, Rajahmundry and Hyderabad."
        })}
      </script>

      {/* HERO SECTION */}
      <section className="bg-gradient-to-r from-[#142B49] via-[#1a385d] to-[#142B49] text-white py-20 lg:py-28 relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1587745416684-47953f16f02f?auto=format&fit=crop&w=1920&q=80"
            alt="Ambulance Service Locations from Nellore"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#142B49] via-[#142B49]/95 to-transparent z-10"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <span className="bg-[#D92332] text-white px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider inline-block shadow">
                Nellore Headquarters • Statewide Coverage
              </span>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
                Ambulance Service from Nellore to <span className="text-[#D92332]">Major Cities</span>
              </h1>

              <p className="text-base sm:text-lg text-gray-200 leading-relaxed max-w-2xl">
                Looking for ambulance transportation from Nellore to another city? Venkat Ambulance Service provides booking assistance for enquiries across multiple destinations. Explore our location pages, select your destination and contact us to check available ambulance options and booking arrangements.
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
                  href="https://wa.me/916304935877?text=Hello%20Venkat%20Ambulance%20Service,%20I%20want%20to%20enquire%20about%20intercity%20ambulance%20booking."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-3 bg-[#16834A] hover:bg-[#126b3b] text-white font-bold text-lg px-8 py-4 rounded-2xl shadow-xl transition transform hover:scale-105"
                >
                  <MessageSquare className="w-5 h-5" />
                  <span>WhatsApp Booking</span>
                </a>
                <a
                  href="#locations-grid"
                  className="inline-flex items-center justify-center gap-3 bg-white text-[#142B49] hover:bg-gray-100 font-bold text-lg px-8 py-4 rounded-2xl shadow-xl transition"
                >
                  <MapPin className="w-5 h-5 text-[#D92332]" />
                  <span>Explore Locations</span>
                </a>
              </div>
            </div>

            {/* Hero Route Illustration Card */}
            <div className="lg:col-span-5">
              <div className="bg-white rounded-3xl p-6 sm:p-8 text-[#182230] shadow-2xl border border-gray-100 space-y-6">
                <div className="rounded-2xl overflow-hidden shadow-md h-48">
                  <img
                    src="https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=800&q=80"
                    alt="Intercity Ambulance Transport"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h3 className="font-black text-lg text-[#142B49] mb-2">Nellore Central Dispatch Hub</h3>
                  <p className="text-xs text-gray-600 mb-4">
                    Connecting Nellore with 10 major destinations across Andhra Pradesh and Telangana 24/7.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {['Tirupati', 'Vijayawada', 'Visakhapatnam', 'Hyderabad', 'Guntur'].map((c, i) => (
                      <span key={i} className="bg-gray-100 text-[#142B49] text-xs font-bold px-3 py-1 rounded-full">
                        {c}
                      </span>
                    ))}
                    <span className="bg-[#D92332]/10 text-[#D92332] text-xs font-bold px-3 py-1 rounded-full">+6 More</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LOCATIONS GRID SECTION */}
      <section id="locations-grid" className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-[#D92332] font-bold text-xs sm:text-sm uppercase tracking-wider block">
              Intercity Destinations
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#142B49]">
              Our Ambulance Booking Enquiry Locations
            </h2>
            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              Explore the destinations for which you can contact Venkat Ambulance Service regarding ambulance transportation from Nellore.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {destinationCards.map((card, idx) => (
              <div key={idx} className="bg-[#F5F7FA] rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-sm flex flex-col justify-between hover:shadow-md transition">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="bg-[#142B49] text-white text-xs font-bold px-3 py-1 rounded-full">
                      Starting: Nellore
                    </span>
                    <MapPin className="w-5 h-5 text-[#D92332]" />
                  </div>
                  <h3 className="text-xl font-extrabold text-[#142B49] mb-2">Nellore to {card.city}</h3>
                  <p className="text-xs text-gray-600 mb-6 leading-relaxed">
                    {card.desc} Reliable patient shifting and freezer box service enquiries.
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-3 pt-4 border-t border-gray-200">
                  <Link
                    to={card.link}
                    className="inline-flex items-center justify-center gap-1.5 bg-[#142B49] hover:bg-[#1a385d] text-white font-bold py-3 px-4 rounded-xl text-xs transition"
                  >
                    <span>View Route</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <a
                    href={`https://wa.me/916304935877?text=Hello%20Venkat%20Ambulance%20Service,%20I%20want%20to%20enquire%20about%20ambulance%20from%20Nellore%20to%20${encodeURIComponent(card.city)}.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 bg-[#16834A] hover:bg-[#126b3b] text-white font-bold py-3 px-4 rounded-xl text-xs transition"
                  >
                    <span>Enquire</span>
                    <MessageSquare className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AMBULANCE SERVICES SECTION */}
      <section className="py-16 sm:py-24 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-[#D92332] font-bold text-xs sm:text-sm uppercase tracking-wider block">
              Fleet Categories
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#142B49]">
              Ambulance Services for Intercity Booking Enquiries
            </h2>
            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              Customers can enquire about their preferred service and confirm vehicle availability for their route. Please note that availability varies by schedule and vehicle dispatch.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicesData.map((service) => (
              <div key={service.id} className="bg-white rounded-3xl p-6 shadow-sm border border-gray-200 flex flex-col justify-between hover:shadow-md transition">
                <div>
                  <div className="rounded-2xl overflow-hidden mb-4 h-48">
                    <img src={service.image} alt={service.title} className="w-full h-full object-cover" />
                  </div>
                  <h3 className="text-xl font-bold text-[#142B49] mb-2">{service.title}</h3>
                  <p className="text-xs text-gray-600 mb-6 leading-relaxed">
                    {service.shortDesc} Available for intercity booking enquiries.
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

      {/* HOW TO ENQUIRE SECTION */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-[#D92332] font-bold text-xs sm:text-sm uppercase tracking-wider block">
              Simple 4-Step Process
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#142B49]">
              How to Enquire About an Ambulance from Nellore
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { step: '01', title: 'Select Your Destination', desc: 'Choose the city you want to travel to from our location list.' },
              { step: '02', title: 'Share Your Details', desc: 'Provide precise pickup address in Nellore and drop location.' },
              { step: '03', title: 'Select Your Service', desc: 'Specify the required ambulance or freezer box service.' },
              { step: '04', title: 'Confirm Your Booking', desc: 'Contact our team to confirm vehicle availability and charges.' }
            ].map((item, idx) => (
              <div key={idx} className="bg-gray-50 p-6 rounded-3xl border border-gray-200 flex flex-col justify-between">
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

      {/* REVERSE ROUTE SECTION */}
      <section className="py-16 sm:py-24 bg-[#142B49] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <div className="max-w-2xl mx-auto space-y-4">
            <span className="text-[#D92332] font-bold text-xs uppercase tracking-wider block">Return Journeys</span>
            <h2 className="text-3xl font-black">Looking for an Ambulance to Nellore?</h2>
            <p className="text-sm text-gray-300 leading-relaxed">
              If your journey starts in another city and your destination is Nellore, explore our reverse-route booking enquiry pages.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3 max-w-5xl mx-auto">
            {reverseRoutes.map((r, idx) => (
              <Link
                key={idx}
                to={r.link}
                className="bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold px-5 py-2.5 rounded-xl text-xs transition inline-flex items-center gap-2"
              >
                <ArrowLeftRight className="w-3.5 h-3.5 text-[#D92332]" />
                <span>{r.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* BOOKING ENQUIRY FORM */}
      <section className="py-16 sm:py-24 bg-[#F5F7FA]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl p-6 sm:p-12 border border-gray-200 shadow-xl">
            <div className="text-center max-w-xl mx-auto mb-8">
              <span className="text-[#D92332] font-bold text-xs uppercase tracking-wider block mb-1">
                Website Enquiry
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-[#142B49]">
                Intercity Ambulance Booking Enquiry
              </h2>
              <p className="text-sm text-gray-600 mt-2">
                Fill out the form below to connect instantly over WhatsApp with Nellore headquarters.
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
                  <label className="block text-xs font-bold uppercase text-gray-700 mb-2">Destination City *</label>
                  <select
                    name="destinationCity"
                    value={formData.destinationCity}
                    onChange={handleFormChange}
                    className="w-full bg-gray-50 border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#D92332]"
                  >
                    {destinationCards.map(d => (
                      <option key={d.city} value={d.city}>{d.city}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-700 mb-2">Pickup Address (Nellore) *</label>
                  <input
                    type="text"
                    name="pickupLocation"
                    required
                    value={formData.pickupLocation}
                    onChange={handleFormChange}
                    placeholder="Exact area / hospital in Nellore"
                    className="w-full bg-gray-50 border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#D92332]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-700 mb-2">Destination Address *</label>
                  <input
                    type="text"
                    name="destination"
                    required
                    value={formData.destination}
                    onChange={handleFormChange}
                    placeholder="Destination hospital or address"
                    className="w-full bg-gray-50 border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#D92332]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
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
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-700 mb-2">Additional Requirements</label>
                  <input
                    type="text"
                    name="requirements"
                    value={formData.requirements}
                    onChange={handleFormChange}
                    placeholder="Optional details..."
                    className="w-full bg-gray-50 border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#D92332]"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full bg-[#16834A] hover:bg-[#126b3b] text-white font-bold py-4 px-6 rounded-2xl shadow-lg transition flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-5 h-5" /> Send Intercity Enquiry on WhatsApp
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* WHY CONTACT VENKAT AMBULANCE SERVICE */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-[#D92332] font-bold text-xs sm:text-sm uppercase tracking-wider block">
              Verified Commitments
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#142B49]">
              Why Contact Venkat Ambulance Service?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: 'Nellore-Based Service', desc: 'Professional healthcare transportation coordinated from Nellore headquarters.' },
              { title: '24/7 Booking Assistance', desc: 'Available around the clock for urgent and planned outstation enquiries.' },
              { title: 'Multiple Service Categories', desc: 'Omni, Eeco, Force Tempo, and Freezer Box options available.' },
              { title: 'Phone & WhatsApp Enquiries', desc: 'Direct communication channels for swift response.' },
              { title: 'Intercity Transportation', desc: 'Connecting Nellore with major cities across Andhra Pradesh and Telangana.' },
              { title: 'Transparent Confirmation', desc: 'Clear confirmation of vehicle availability before dispatch.' }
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

      {/* FAQ SECTION */}
      <FAQSection 
        faqs={locationFaqs} 
        title="Frequently Asked Questions About Intercity Ambulance Locations" 
        subtitle="Original and honest answers regarding ambulance booking enquiries from Nellore." 
      />

      {/* FINAL CTA */}
      <CTASection 
        title="Need Ambulance Booking Assistance from Nellore?" 
        description="Select your destination and contact Venkat Ambulance Service to enquire about available ambulance options and intercity booking arrangements." 
      />
    </div>
  );
};
