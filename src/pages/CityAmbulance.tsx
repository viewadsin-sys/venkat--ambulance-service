import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Phone, MessageSquare, CheckCircle2, Clock, MapPin, Ambulance, ArrowRight, ShieldCheck, FileText } from 'lucide-react';
import { CityItem, citiesData, citySlugToPath } from '../data/cities';
import { servicesData } from '../data/services';
import { FAQSection } from '../components/FAQSection';
import { CTASection } from '../components/CTASection';
import { EnquiryForm } from '../components/EnquiryForm';

interface CityAmbulanceProps {
  city: CityItem;
}

export const CityAmbulance: React.FC<CityAmbulanceProps> = ({ city }) => {
  useEffect(() => {
    document.title = city.seoTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', city.metaDescription);
    }
    window.scrollTo(0, 0);
  }, [city]);

  const otherCities = citiesData.filter((c) => c.slug !== city.slug);

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#182230]">
      {/* Structured Data JSON-LD */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          "serviceType": `Ambulance Service in ${city.name}`,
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
          "areaServed": [city.name, "Andhra Pradesh"],
          "description": city.metaDescription
        })}
      </script>

      {/* HERO */}
      <section className="bg-[#142B49] text-white py-20 lg:py-28 relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-25">
          <img
            src="https://images.unsplash.com/photo-1587745416684-47953f16f02f?auto=format&fit=crop&w=1920&q=80"
            alt={`Ambulance Service in ${city.name}`}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#142B49] via-[#142B49]/90 to-transparent z-10"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 bg-[#D92332] text-white px-4 py-2 rounded-full text-xs sm:text-sm font-extrabold uppercase tracking-wider shadow-lg">
                <MapPin className="w-4 h-4" /> {city.region}
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
                Ambulance Service in <span className="text-[#D92332]">{city.name}</span>
              </h1>

              <p className="text-base sm:text-lg text-gray-200 leading-relaxed max-w-2xl">
                {city.intro1}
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
                  href={`https://wa.me/916304935877?text=Hello%20Venkat%20Ambulance%20Service,%20I%20need%20booking%20assistance%20in%20${encodeURIComponent(city.name)}.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-3 bg-[#16834A] hover:bg-[#126b3b] text-white font-bold text-lg px-8 py-4 rounded-2xl shadow-xl transition transform hover:scale-105"
                >
                  <MessageSquare className="w-5 h-5" />
                  <span>WhatsApp Booking</span>
                </a>
                <a
                  href="#city-enquiry-form"
                  className="inline-flex items-center justify-center gap-3 bg-white text-[#142B49] hover:bg-gray-100 font-bold text-lg px-8 py-4 rounded-2xl shadow-xl transition"
                >
                  <FileText className="w-5 h-5 text-[#D92332]" />
                  <span>Enquire Now</span>
                </a>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-gray-700/60">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-red-500/20 text-[#D92332] flex items-center justify-center">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="block font-black text-white text-base">24/7</span>
                    <span className="text-xs text-gray-300">Booking Assistance</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center">
                    <Ambulance className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="block font-black text-white text-base">5</span>
                    <span className="text-xs text-gray-300">Service Options</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-green-500/20 text-[#16834A] flex items-center justify-center">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="block font-black text-white text-base">{city.name}</span>
                    <span className="text-xs text-gray-300">& Surrounds</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Hero Call Card */}
            <div className="lg:col-span-5">
              <div className="bg-white rounded-3xl p-6 sm:p-8 text-[#182230] shadow-2xl border border-gray-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-red-100 text-[#D92332] flex items-center justify-center">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-black text-lg text-[#142B49]">{city.name} Booking Helpline</h3>
                    <p className="text-xs text-gray-500">{city.tagline}</p>
                  </div>
                </div>
                <p className="text-sm text-gray-600 mb-6">
                  Call our helpline with your pickup point and destination to check vehicle availability for {city.name}.
                </p>
                <div className="space-y-4">
                  <a
                    href="tel:+916304935877"
                    className="w-full flex items-center justify-center gap-3 bg-[#D92332] hover:bg-[#b51c28] text-white font-black py-4 px-6 rounded-2xl shadow-lg transition text-base"
                  >
                    <Phone className="w-5 h-5" /> 6304935877
                  </a>
                  <a
                    href={`https://wa.me/916304935877?text=Hello%20Venkat%20Ambulance%20Service,%20I%20want%20to%20enquire%20about%20ambulance%20service%20in%20${encodeURIComponent(city.name)}.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-3 bg-[#16834A] hover:bg-[#126b3b] text-white font-bold py-4 px-6 rounded-2xl shadow-lg transition text-base"
                  >
                    <MessageSquare className="w-5 h-5" /> WhatsApp Enquiry
                  </a>
                </div>
                <p className="mt-6 pt-4 border-t border-gray-100 text-xs text-gray-500">
                  Vehicle availability and arrangements are confirmed before dispatch.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <span className="text-[#D92332] font-bold text-xs sm:text-sm uppercase tracking-wider block">
              About This Location
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#142B49] leading-tight">
              Ambulance Booking Assistance for {city.name}
            </h2>
            <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
              {city.intro2}
            </p>
            <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
              Venkat Ambulance Service operates from Nellore and accepts enquiries for {city.name} and the surrounding district. Booking assistance is available 24/7 by phone, WhatsApp or the website enquiry form.
            </p>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-16 sm:py-24 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#D92332] font-bold text-xs sm:text-sm uppercase tracking-wider block mb-2">
              Service Options
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#142B49] mb-4">
              Services Available for {city.name} Enquiries
            </h2>
            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              Choose the vehicle category that fits the journey and the number of attendants travelling with the patient.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicesData.map((service) => (
              <div
                key={service.id}
                className="bg-white rounded-3xl p-6 shadow-sm border border-gray-200 flex flex-col justify-between"
              >
                <div>
                  <div className="rounded-2xl overflow-hidden mb-4 h-44">
                    <img
                      src={service.image}
                      alt={`${service.title} in ${city.name}`}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <h3 className="text-xl font-bold text-[#142B49] mb-2">{service.title}</h3>
                  <p className="text-xs text-gray-600 mb-4 leading-relaxed">{service.shortDesc}</p>
                </div>
                <Link
                  to={`/${service.slug}/`}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#D92332] hover:underline pt-4 border-t border-gray-100"
                >
                  <span>View Details</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COVERAGE AREAS */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-6 space-y-6">
              <span className="text-[#D92332] font-bold text-xs sm:text-sm uppercase tracking-wider block">
                Local Coverage
              </span>
              <h2 className="text-3xl font-black text-[#142B49]">
                Areas We Accept Enquiries From in {city.name}
              </h2>
              <p className="text-base text-gray-600 leading-relaxed">
                Share the exact pickup point so the driver can be guided without delay. These are the localities most enquiries come from:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {city.areas.map((area) => (
                  <div
                    key={area}
                    className="flex items-center gap-2.5 bg-gray-50 p-3.5 rounded-xl border border-gray-100"
                  >
                    <MapPin className="w-4 h-4 text-[#D92332] flex-shrink-0" />
                    <span className="text-sm font-semibold text-[#182230]">{area}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <span className="text-[#D92332] font-bold text-xs sm:text-sm uppercase tracking-wider block">
                Common Pickup &amp; Drop Points
              </span>
              <h2 className="text-3xl font-black text-[#142B49]">
                Hospitals and Landmarks in {city.name}
              </h2>
              <p className="text-base text-gray-600 leading-relaxed">
                Families usually ask us to coordinate pickups or drops at the following kinds of locations:
              </p>
              <ul className="space-y-3 pt-2">
                {city.landmarks.map((landmark) => (
                  <li key={landmark} className="flex items-start gap-3 text-sm text-gray-700">
                    <CheckCircle2 className="w-5 h-5 text-[#16834A] flex-shrink-0 mt-0.5" />
                    <span>{landmark}</span>
                  </li>
                ))}
              </ul>
              <div className="bg-[#142B49] text-white p-6 rounded-2xl border border-gray-700">
                <p className="text-sm text-gray-200 leading-relaxed mb-4">
                  Need a vehicle at {city.name} right now? Call the helpline and share your pickup details.
                </p>
                <a
                  href="tel:+916304935877"
                  className="inline-flex items-center gap-2 bg-[#D92332] hover:bg-[#b51c28] text-white font-bold px-5 py-3 rounded-xl text-sm transition shadow"
                >
                  <Phone className="w-4 h-4" /> Call 6304935877
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW TO BOOK */}
      <section className="py-16 sm:py-24 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#D92332] font-bold text-xs sm:text-sm uppercase tracking-wider block mb-2">
              Simple Steps
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#142B49] mb-4">
              How to Book an Ambulance in {city.name}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { step: 'Step 1', title: 'Call or WhatsApp', desc: 'Contact Venkat Ambulance Service at 6304935877.' },
              { step: 'Step 2', title: 'Share Locations', desc: `Provide your pickup address in ${city.name} and the destination.` },
              { step: 'Step 3', title: 'Choose a Vehicle', desc: 'Discuss Omni, Eeco, Force Tempo or freezer box options.' },
              { step: 'Step 4', title: 'Confirm the Booking', desc: 'Confirm availability, timing and charges with our team.' }
            ].map((item, idx) => (
              <div key={idx} className="bg-white p-8 rounded-3xl border border-gray-200 shadow-sm">
                <span className="text-xs font-black text-[#D92332] uppercase tracking-wider block mb-2">
                  {item.step}
                </span>
                <h3 className="text-lg font-bold text-[#142B49] mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <FAQSection
        faqs={city.faqs}
        title={`Frequently Asked Questions About Ambulance Service in ${city.name}`}
        subtitle={`Answers to common questions about ambulance and freezer box booking enquiries in ${city.name}.`}
      />

      {/* ENQUIRY FORM */}
      <section id="city-enquiry-form" className="py-16 sm:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <EnquiryForm />
        </div>
      </section>

      {/* OTHER CITIES */}
      <section className="py-16 bg-[#F5F7FA] border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-black text-[#142B49] mb-8">
            Ambulance Services in Other Locations
          </h2>
          <div className="flex flex-wrap justify-center gap-3">
            {otherCities.map((other) => (
              <Link
                key={other.slug}
                to={citySlugToPath(other.slug)}
                className="bg-white hover:bg-gray-100 border border-gray-200 text-[#142B49] font-bold px-5 py-2.5 rounded-xl text-sm transition"
              >
                Ambulance in {other.name}
              </Link>
            ))}
            <Link
              to="/ambulance-service-locations/"
              className="bg-[#142B49] hover:bg-[#1a385d] text-white font-bold px-5 py-2.5 rounded-xl text-sm transition"
            >
              All Locations
            </Link>
          </div>
        </div>
      </section>

      <CTASection
        title={`Need an Ambulance in ${city.name}?`}
        description={`Contact Venkat Ambulance Service for booking assistance in ${city.name}. Share your pickup point and destination to discuss availability and arrangements.`}
      />
    </div>
  );
};
