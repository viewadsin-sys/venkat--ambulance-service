import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Phone, MessageSquare, CheckCircle2, Clock, MapPin, Ambulance, ArrowRight, ShieldCheck, FileText } from 'lucide-react';
import { FAQSection } from '../components/FAQSection';
import { CTASection } from '../components/CTASection';
import { servicesData } from '../data/services';
import '../styles/AboutUs.css';

export const AboutUs: React.FC = () => {
  useEffect(() => {
    document.title = "About Venkat Ambulance Service | Nellore, Andhra Pradesh";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', 'Learn about Venkat Ambulance Service in Nellore. Contact us for ambulance and freezer box service enquiries across Nellore and Andhra Pradesh.');
    }
    window.scrollTo(0, 0);
  }, []);

  const aboutFaqs = [
    {
      question: "Where is Venkat Ambulance Service located?",
      answer: "Venkat Ambulance Service is based in Nellore, Andhra Pradesh, India, providing booking assistance for local and statewide transport enquiries."
    },
    {
      question: "Which ambulance services can I enquire about?",
      answer: "You can enquire about Omni Ambulance, Eeco Ambulance, Force Tempo Ambulance, Freezer Box Ambulance, and standalone Freezer Box Services."
    },
    {
      question: "Does Venkat Ambulance Service accept enquiries across Andhra Pradesh?",
      answer: "Yes, while based in Nellore, we accept service enquiries connecting Nellore to other cities and districts across Andhra Pradesh."
    },
    {
      question: "How can I contact Venkat Ambulance Service?",
      answer: "You can contact us via phone call at 6304935877, message us on WhatsApp, or fill out our website enquiry form."
    },
    {
      question: "Is booking assistance available 24/7?",
      answer: "Yes, Venkat Ambulance Service provides 24/7 booking assistance and enquiry support every day of the year."
    },
    {
      question: "Can I enquire about freezer box services?",
      answer: "Yes, we accept dedicated enquiries for freezer box ambulance transport and standalone dead body freezer box rentals."
    },
    {
      question: "How can I check vehicle availability?",
      answer: "You can check vehicle availability by calling our 24/7 hotline at 6304935877 or messaging us on WhatsApp."
    },
    {
      question: "Can I make an enquiry through WhatsApp?",
      answer: "Yes, you can easily connect with our team through WhatsApp to share your pickup location, destination, and booking requirements."
    }
  ];

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#182230]">
      {/* Structured Data JSON-LD */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          "name": "Venkat Ambulance Service",
          "telephone": "+916304935877",
          "address": {
            "@type": "PostalAddress",
            "addressLocality": "Nellore",
            "addressRegion": "Andhra Pradesh",
            "addressCountry": "IN"
          },
          "areaServed": ["Nellore", "Andhra Pradesh"],
          "description": "Venkat Ambulance Service is based in Nellore, Andhra Pradesh, providing 24/7 booking assistance for ambulance transportation and freezer box service enquiries."
        })}
      </script>


      {/* SECTION 1: ABOUT US HERO */}
      <section className="about-hero-bg text-white py-20 lg:py-28 relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1920&q=80"
            alt="Venkat Ambulance Service Nellore"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#142B49] via-[#142B49]/90 to-transparent z-10"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <span className="bg-[#D92332] text-white px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider inline-block shadow">
                About Venkat Ambulance Service
              </span>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
                About Venkat Ambulance Service – <span className="text-[#D92332]">Supporting Transportation Needs in Nellore</span>
              </h1>

              <p className="text-base sm:text-lg text-gray-200 leading-relaxed max-w-2xl">
                Venkat Ambulance Service is based in Nellore, Andhra Pradesh, and provides booking assistance for ambulance transportation and freezer box service enquiries. We help customers discuss their transportation requirements, share journey details and enquire about available arrangements across Nellore and Andhra Pradesh.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
                <a
                  href="tel:+916304935877"
                  className="inline-flex items-center justify-center gap-3 bg-[#D92332] hover:bg-[#b51c28] text-white font-black text-lg px-8 py-4 rounded-2xl shadow-xl transition transform hover:scale-105 animate-pulse"
                >
                  <Phone className="w-5 h-5" />
                  <span>Call Us: 6304935877</span>
                </a>
                <a
                  href="https://wa.me/916304935877?text=Hello%20Venkat%20Ambulance%20Service,%20I%20would%20like%20to%20know%20more%20about%20your%20services."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-3 bg-[#16834A] hover:bg-[#126b3b] text-white font-bold text-lg px-8 py-4 rounded-2xl shadow-xl transition transform hover:scale-105"
                >
                  <MessageSquare className="w-5 h-5" />
                  <span>Contact on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Hero Image Card */}
            <div className="lg:col-span-5">
              <div className="bg-white rounded-3xl p-6 sm:p-8 text-[#182230] shadow-2xl border border-gray-100">
                <div className="rounded-2xl overflow-hidden mb-6 shadow-md">
                  <img
                    src="https://images.unsplash.com/photo-1587745416684-47953f16f02f?auto=format&fit=crop&w=800&q=80"
                    alt="Ambulance Vehicle"
                    className="w-full h-56 object-cover"
                  />
                </div>
                <h3 className="font-black text-lg text-[#142B49] mb-2">24/7 Booking Support</h3>
                <p className="text-sm text-gray-600 mb-6">
                  Direct helpline for patient transfer & freezer box enquiries in Nellore & Andhra Pradesh.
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

      {/* SECTION 2: WHO WE ARE */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <span className="text-[#D92332] font-bold text-xs sm:text-sm uppercase tracking-wider block">
              Our Identity
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#142B49] leading-tight">
              Your Contact Point for Ambulance Service Enquiries in Nellore
            </h2>
            <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
              Arranging ambulance transportation or related services can be challenging, particularly when time and coordination matter. Venkat Ambulance Service provides a direct contact point for customers looking for ambulance and freezer box service arrangements.
            </p>
            <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
              Based in Nellore, we accept service enquiries for Nellore and locations across Andhra Pradesh. Customers can contact our team by phone, WhatsApp or the website enquiry form to discuss their requirements.
            </p>
            <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
              Our focus is to make the enquiry and booking process straightforward by helping customers share the necessary journey and service information.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 3: OUR SERVICES */}
      <section className="py-16 sm:py-24 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#D92332] font-bold text-xs sm:text-sm uppercase tracking-wider block mb-2">
              Service Portfolio
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#142B49] mb-4">
              Ambulance and Freezer Box Services
            </h2>
            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              Explore our specialized vehicle options and mortuary transportation services available for enquiries in Nellore and AP.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicesData.map((service) => (
              <div key={service.id} className="about-card-hover bg-white rounded-3xl p-6 shadow-sm border border-gray-200 flex flex-col justify-between">
                <div>
                  <div className="rounded-2xl overflow-hidden mb-4 h-48">
                    <img src={service.image} alt={service.title} className="w-full h-full object-cover" />
                  </div>
                  <h3 className="text-xl font-bold text-[#142B49] mb-2">{service.title}</h3>
                  <p className="text-xs text-gray-600 mb-6 leading-relaxed">
                    {service.id === 'omni-ambulance' && 'Enquire about Omni ambulance transportation arrangements in Nellore and Andhra Pradesh.'}
                    {service.id === 'eeco-ambulance' && 'Contact us to discuss Eeco ambulance transportation requirements and availability.'}
                    {service.id === 'force-tempo-ambulance' && 'Enquire about Force Tempo ambulance transportation for local and outstation journeys.'}
                    {service.id === 'freezer-box-ambulance' && 'Contact our team to discuss freezer box ambulance transportation arrangements.'}
                    {service.id === 'freezer-box-services' && 'Make an enquiry about freezer box services and related arrangements.'}
                  </p>
                </div>
                <Link
                  to={`/${service.slug}/`}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#D92332] hover:underline pt-4 border-t border-gray-100"
                >
                  <span>View Service</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: OUR SERVICE APPROACH */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#D92332] font-bold text-xs sm:text-sm uppercase tracking-wider block mb-2">
              Our Approach
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#142B49] mb-4">
              Making Service Enquiries Simple and Accessible
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: 'Direct Communication', desc: 'Customers can contact the team directly to explain their requirements.' },
              { title: 'Booking Assistance', desc: 'Get assistance with discussing service and booking arrangements.' },
              { title: 'Location-Based Enquiries', desc: 'Share pickup and destination details for Nellore and Andhra Pradesh enquiries.' },
              { title: 'Multiple Contact Options', desc: 'Enquire by phone, WhatsApp or the website form.' }
            ].map((item, idx) => (
              <div key={idx} className="bg-gray-50 p-8 rounded-3xl border border-gray-200">
                <div className="w-12 h-12 rounded-2xl bg-[#D92332] text-white flex items-center justify-center font-bold mb-6">
                  0{idx + 1}
                </div>
                <h3 className="text-lg font-bold text-[#142B49] mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: OUR SERVICE COVERAGE */}
      <section className="py-16 sm:py-24 bg-[#142B49] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl space-y-6">
          <span className="text-[#D92332] font-bold text-xs uppercase tracking-wider block">
            Service Coverage
          </span>
          <h2 className="text-3xl sm:text-4xl font-black">
            Serving Nellore and Accepting Enquiries Across Andhra Pradesh
          </h2>
          <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
            Venkat Ambulance Service is based in Nellore and accepts enquiries for ambulance and freezer box services across Andhra Pradesh. Customers can contact us with their pickup location and destination to discuss service availability and travel arrangements.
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

      {/* SECTION 6: WHY CONTACT US? */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#D92332] font-bold text-xs sm:text-sm uppercase tracking-wider block mb-2">
              Verified Commitments
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#142B49] mb-4">
              Why Contact Venkat Ambulance Service?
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
              { title: 'Direct Phone Contact', desc: 'Call 6304935877 anytime for immediate verbal assistance.' },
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

      {/* SECTION 7: HOW TO CONTACT AND BOOK */}
      <section className="py-16 sm:py-24 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#D92332] font-bold text-xs sm:text-sm uppercase tracking-wider block mb-2">
              Simple Steps
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#142B49] mb-4">
              Simple Steps to Make an Enquiry
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
            {[
              { step: 'Step 1', title: 'Choose Service', desc: 'Choose the required ambulance or freezer box service.' },
              { step: 'Step 2', title: 'Call or WhatsApp', desc: 'Call or WhatsApp Venkat Ambulance Service.' },
              { step: 'Step 3', title: 'Share Details', desc: 'Share your pickup location, destination and requirements.' },
              { step: 'Step 4', title: 'Confirm Arrangements', desc: 'Discuss availability and confirm booking details.' }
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
              className="inline-flex items-center gap-3 bg-[#D92332] hover:bg-[#b51c28] text-white font-bold text-lg px-8 py-4 rounded-2xl shadow-xl transition animate-pulse"
            >
              <Phone className="w-5 h-5" /> Call 6304935877
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 8: FREQUENTLY ASKED QUESTIONS */}
      <FAQSection 
        faqs={aboutFaqs} 
        title="Frequently Asked Questions About Venkat Ambulance Service" 
        subtitle="Original and honest answers regarding our ambulance transportation and freezer box service enquiries in Nellore and Andhra Pradesh." 
      />

      {/* SECTION 9: CONTACT CTA */}
      <CTASection 
        title="Need Ambulance or Freezer Box Service Assistance?" 
        description="Contact Venkat Ambulance Service in Nellore to discuss your transportation or freezer box service requirements. Our team accepts enquiries across Andhra Pradesh." 
      />
    </div>
  );
};
