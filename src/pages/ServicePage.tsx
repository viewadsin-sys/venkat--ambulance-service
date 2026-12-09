import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Phone, MessageSquare, CheckCircle2, Ambulance, ArrowRight, ShieldCheck, Clock, MapPin } from 'lucide-react';
import { servicesData, ServiceItem } from '../data/services';
import { EnquiryForm } from '../components/EnquiryForm';
import { FAQSection } from '../components/FAQSection';
import { CTASection } from '../components/CTASection';

export const ServicePage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const service = servicesData.find((s) => s.slug === slug);

  useEffect(() => {
    if (service) {
      document.title = service.seoTitle;
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute('content', service.seoDescription);
      }
    }
    window.scrollTo(0, 0);
  }, [service]);

  if (!service) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-3xl font-black text-[#142B49] mb-4">Service Not Found</h1>
        <p className="text-gray-600 mb-6">The requested ambulance service page could not be found.</p>
        <Link to="/" className="bg-[#D92332] text-white font-bold px-6 py-3 rounded-xl">
          Back to Home
        </Link>
      </div>
    );
  }

  // Create customized FAQs per service
  const serviceFaqs = [
    {
      question: `How can I book ${service.title} in Nellore?`,
      answer: `You can instantly book ${service.title} by calling our 24/7 hotline at 6304935877, messaging us on WhatsApp, or submitting our online enquiry form.`
    },
    {
      question: `Is ${service.title} available 24 hours?`,
      answer: `Yes, Venkat Ambulance Service provides round-the-clock availability for ${service.title} in Nellore and across Andhra Pradesh.`
    },
    {
      question: `What are the key benefits of choosing ${service.title}?`,
      answer: `${service.shortDesc} It offers reliable transit, experienced drivers, and prompt emergency coordination.`
    },
    {
      question: `Do you provide outstation transportation with ${service.title}?`,
      answer: `Yes, we coordinate both local transfers within Nellore and outstation patient shifting or transit across all districts of Andhra Pradesh.`
    },
    {
      question: `What is the contact number for booking ${service.title}?`,
      answer: `You can call us directly at 6304935877 anytime for immediate booking and availability enquiries.`
    }
  ];

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#182230]">

      {/* Hero Section */}
      <section className="bg-[#142B49] text-white py-20 lg:py-24 relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <img src={service.image} alt={service.title} className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#142B49] via-[#142B49]/95 to-transparent z-10"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <span className="bg-[#D92332] text-white px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider inline-block shadow">
                24/7 Service Available
              </span>
              <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
                {service.title} in Nellore
              </h1>
              <p className="text-base sm:text-lg text-gray-200 leading-relaxed max-w-2xl">
                {service.fullDesc}
              </p>
              <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
                <a
                  href="tel:+916304935877"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-[#D92332] hover:bg-[#b51c28] text-white font-black text-lg px-8 py-4 rounded-2xl shadow-xl transition animate-pulse"
                >
                  <Phone className="w-5 h-5" />
                  <span>Call 6304935877</span>
                </a>
                <a
                  href={`https://wa.me/916304935877?text=Hello%20Venkat%20Ambulance%20Service,%20I%20want%20to%20enquire%20about%20${encodeURIComponent(service.title)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-[#16834A] hover:bg-[#126b3b] text-white font-bold text-lg px-8 py-4 rounded-2xl shadow-xl transition"
                >
                  <MessageSquare className="w-5 h-5" />
                  <span>WhatsApp Booking</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-white rounded-3xl p-6 sm:p-8 text-[#182230] shadow-2xl border border-gray-100">
                <h3 className="text-xl font-bold text-[#142B49] mb-4">Service Highlights</h3>
                <ul className="space-y-3 mb-6">
                  {service.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-gray-700">
                      <CheckCircle2 className="w-5 h-5 text-[#16834A] flex-shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
                <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100 text-center">
                  <span className="text-xs text-gray-500 block mb-1">Direct Helpline</span>
                  <a href="tel:+916304935877" className="text-lg font-black text-[#D92332]">6304935877</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Details */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <h2 className="text-3xl font-black text-[#142B49]">
                Professional {service.title} Coordination
              </h2>
              <p className="text-base text-gray-600 leading-relaxed">
                Venkat Ambulance Service provides dependable {service.title} in Nellore with professional drivers and responsive customer support. Whether you require local hospital shifting or outstation transportation across Andhra Pradesh, our team ensures prompt assistance.
              </p>
              <p className="text-base text-gray-600 leading-relaxed">
                Contact us at any hour of the day or night to verify vehicle availability, discuss your pickup and destination requirements, and arrange immediate transit.
              </p>
              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                  <h4 className="font-bold text-[#142B49] text-sm mb-1">Available 24/7</h4>
                  <p className="text-xs text-gray-600">Round the clock emergency hotline</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                  <h4 className="font-bold text-[#142B49] text-sm mb-1">Nellore & AP</h4>
                  <p className="text-xs text-gray-600">Local and statewide coverage</p>
                </div>
              </div>
            </div>
            <div className="lg:col-span-6">
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-[400px] object-cover rounded-3xl shadow-xl border border-gray-100"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Enquiry Form */}
      <section className="py-16 bg-[#F5F7FA]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <EnquiryForm />
        </div>
      </section>

      {/* FAQ */}
      <FAQSection faqs={serviceFaqs} title={`FAQs About ${service.title}`} />

      {/* Related Services */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-black text-[#142B49] mb-8">Explore Other Services</h2>
          <div className="flex flex-wrap justify-center gap-4">
            {servicesData.filter((s) => s.slug !== service.slug).map((s) => (
              <Link
                key={s.id}
                to={`/${s.slug}/`}
                className="bg-gray-50 hover:bg-gray-100 border border-gray-200 text-[#142B49] font-bold px-6 py-3 rounded-xl text-sm transition"
              >
                {s.title}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
};
